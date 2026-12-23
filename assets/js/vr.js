/* Sage & Oak — first-person walkthrough + WebXR (three.js r187, locally vendored) */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { INTERIOR, OBSTACLES, EYE_HEIGHT, PLAYER_RADIUS } from './spatial-data.js';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const stage = $('#vr-stage');
const canvas = $('#scene-vr');
const statusText = $('#xr-status');
const veil = $('#vr-veil');
const loadingEl = $('#vr-loading');
const errorEl = $('#vr-error');
const helpDialog = $('#vr-help');
const root = document.documentElement;

/* ------------------------------------------------------------------ spatial helpers */
const CIRCLE = Array.from({ length: 16 }, (_, k) => [PLAYER_RADIUS * Math.cos(k * Math.PI / 8), PLAYER_RADIUS * Math.sin(k * Math.PI / 8)]);
function insidePolygon(x, y) {
  let inside = false; const n = INTERIOR.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = INTERIOR[i][0], yi = INTERIOR[i][1], xj = INTERIOR[j][0], yj = INTERIOR[j][1];
    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}
function isFree(x, y) {
  if (!insidePolygon(x, y)) return false;
  for (let i = 0; i < CIRCLE.length; i++) if (!insidePolygon(x + CIRCLE[i][0], y + CIRCLE[i][1])) return false;
  for (let i = 0; i < OBSTACLES.length; i++) {
    const o = OBSTACLES[i];
    if (x > o[0] - PLAYER_RADIUS && x < o[2] + PLAYER_RADIUS && y > o[1] - PLAYER_RADIUS && y < o[3] + PLAYER_RADIUS) return false;
  }
  return true;
}
/** Move an actor {x,y} in plan space with wall sliding; sub-steps prevent tunnelling. Returns whether it moved. */
function moveActor(actor, dx, dy) {
  const dist = Math.hypot(dx, dy);
  if (dist < 1e-6) return false;
  const steps = Math.max(1, Math.ceil(dist / 0.055));
  const sx = dx / steps, sy = dy / steps;
  let moved = false;
  for (let i = 0; i < steps; i++) {
    if (isFree(actor.x + sx, actor.y + sy)) { actor.x += sx; actor.y += sy; moved = true; }
    else if (isFree(actor.x + sx, actor.y)) { actor.x += sx; moved = true; }
    else if (isFree(actor.x, actor.y + sy)) { actor.y += sy; moved = true; }
    else break;
  }
  return moved;
}

/* ------------------------------------------------------------------ rooms & waypoints */
const ROOMS = {
  foyer: { zh: '玄關', en: 'Entry Foyer' },
  living: { zh: '客廳', en: 'Living Room' },
  dining: { zh: '餐廳', en: 'Dining Room' },
  kitchen: { zh: '廚房', en: 'Kitchen' },
  master: { zh: '主臥', en: 'Master Bedroom' },
  bed1: { zh: '次臥一', en: 'Bedroom One' },
  bed2: { zh: '次臥二', en: 'Bedroom Two' },
  pbath: { zh: '公衛', en: 'Guest Bath' },
  mbath: { zh: '主衛', en: 'Ensuite Bath' },
  hall: { zh: '走廊', en: 'Corridor' },
};
function getRoom(x, y) {
  if (y > 10.45 && x > 4.0 && x < 5.3) return 'foyer';
  if (x > 4.55 && y > 1.25 && y < 3.56) return 'mbath';
  if (x > 4.50 && y >= 3.56 && y < 5.68) return 'pbath';
  if (x > 4.50 && y >= 5.68 && y < 7.67) return 'kitchen';
  if (x < 4.55 && y < 3.6) return 'master';
  if (x < 3.6 && y >= 3.62 && y < 6.16) return 'bed1';
  if (x < 3.6 && y >= 6.16 && y < 8.32) return 'bed2';
  if (x > 3.5 && x < 4.58 && y >= 3.6 && y < 8.32) return 'hall';
  if (x > 4.45 && y >= 8.12 && y < 9.86 && x < 6.86) return 'dining';
  return 'living';
}
const wp = (id, zh, en, x, y, tx, ty) => ({ id, zh, en, x, y, target: [tx, ty], yaw: Math.atan2(-(tx - x), ty - y), pitch: -0.035 });
const WAYPOINTS = [
  wp('foyer', '玄關', 'Entry Foyer', 4.62, 11.05, 4.35, 9.4),
  wp('living', '客廳', 'Living Room', 4.10, 9.62, 2.2, 8.95),
  wp('dining', '餐廳', 'Dining Room', 6.36, 9.72, 5.1, 8.32),
  wp('kitchen', '廚房', 'Kitchen', 4.92, 6.30, 6.6, 6.30),
  wp('master', '主臥', 'Master Bedroom', 2.95, 1.50, 2.1, 2.95),
  wp('bed1', '次臥一', 'Bedroom One', 2.95, 4.25, 1.25, 5.15),
  wp('bed2', '次臥二', 'Bedroom Two', 3.05, 7.38, 1.4, 7.35),
  wp('pbath', '公衛', 'Guest Bath', 4.86, 4.62, 5.75, 4.42),
  wp('mbath', '主衛', 'Ensuite Bath', 4.95, 2.32, 5.62, 3.02),
];
const WP_BY_ID = Object.fromEntries(WAYPOINTS.map((w) => [w.id, w]));

/* ------------------------------------------------------------------ runtime state */
const player = { x: WAYPOINTS[0].x, y: WAYPOINTS[0].y, yaw: WAYPOINTS[0].yaw, pitch: WAYPOINTS[0].pitch };
const xr = { active: false, supported: false, x: player.x, y: player.y, yaw: player.yaw, stickLatch: false };
const keys = new Set();
const joy = { active: false, id: null, x: 0, y: 0, cx: 0, cy: 0, radius: 42, el: null, knob: null };
let velF = 0, velS = 0, bobPhase = 0, bobAmp = 0;
let teleporting = false, ready = false, loadingFailed = false;
let currentRoom = 'foyer';
let engineStarted = false;
let modelLoading = false;

let renderer, scene, camera, rig, pmrem, model;
let controllers = [], ringHits = [], rings = [];
const raycaster = new THREE.Raycaster(); const tempMatrix = new THREE.Matrix4();
let lastFrame = performance.now();

/* ------------------------------------------------------------------ HUD */
function setXrStatus(state, text) {
  if (!statusText) return;
  statusText.dataset.state = state;
  statusText.textContent = text;
  if (state === 'off' || state === 'error') statusText.title = 'VR 沉浸模式需要相容 WebXR 的頭戴裝置，並以 HTTPS（或 localhost）開啟。桌面與手機的第一身模式可完整使用。';
}
function updateRoom(force = false) {
  const id = getRoom(player.x, player.y);
  if (!force && id === currentRoom) return;
  currentRoom = id;
  const room = ROOMS[id] || ROOMS.living;
  const roomEl = $('#vr-room'), enEl = $('#vr-room-en');
  if (roomEl) roomEl.textContent = room.zh;
  if (enEl) enEl.textContent = room.en;
  $$('.vr-chip[data-wp]').forEach((chip) => chip.setAttribute('aria-pressed', chip.dataset.wp === id ? 'true' : 'false'));
  // Keep the current room's chip visible in the horizontal waypoint strip.
  const strip = $('#vr-waypoints');
  const activeChip = strip && strip.querySelector('.vr-chip[aria-pressed="true"]');
  if (strip && activeChip) {
    const stripRect = strip.getBoundingClientRect();
    const chipRect = activeChip.getBoundingClientRect();
    if (chipRect.left < stripRect.left - 1 || chipRect.right > stripRect.right + 1) {
      const delta = (chipRect.left - stripRect.left) + chipRect.width / 2 - stripRect.width / 2;
      strip.scrollTo({ left: Math.max(0, strip.scrollLeft + delta), behavior: 'auto' });
    }
  }
}
const DIRECTIONS = ['北 N', '東北 NE', '東 E', '東南 SE', '南 S', '西南 SW', '西 W', '西北 NW'];
function updateCompass() {
  const yaw = xr.active ? xr.yaw : player.yaw;
  const bearing = ((-yaw * 180 / Math.PI) % 360 + 360) % 360;
  const bEl = $('#vr-bearing'), dEl = $('#vr-dir'), arrow = $('#vr-compass-arrow');
  if (bEl) bEl.textContent = Math.round(bearing) + '°';
  if (dEl) dEl.textContent = DIRECTIONS[Math.round(bearing / 45) % 8];
  if (arrow) arrow.style.transform = `rotate(${-bearing}deg)`;
}
function buildWaypointChips() {
  const wrap = $('#vr-waypoints'); if (!wrap) return;
  wrap.innerHTML = '';
  WAYPOINTS.forEach((w, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'vr-chip'; b.dataset.wp = w.id;
    b.setAttribute('aria-pressed', w.id === currentRoom ? 'true' : 'false');
    b.setAttribute('aria-label', `傳送到${w.zh}`);
    b.innerHTML = `<kbd>${i + 1}</kbd>${w.zh}`;
    b.addEventListener('click', () => teleport(w, { animate: true }));
    wrap.appendChild(b);
  });
}
function buildRings() {
  rings.forEach((r) => { scene.remove(r); r.geometry.dispose(); r.material.dispose(); });
  rings = []; ringHits = [];
  const ringGeo = new THREE.TorusGeometry(0.27, 0.024, 8, 44);
  const haloGeo = new THREE.TorusGeometry(0.36, 0.012, 6, 44);
  WAYPOINTS.forEach((w, i) => {
    const g = new THREE.Group();
    g.position.set(w.x, 0.035, -w.y);
    const mat = new THREE.MeshBasicMaterial({ color: 0xf3d79e, transparent: true, opacity: 0.86, depthWrite: false, toneMapped: false });
    const ring = new THREE.Mesh(ringGeo, mat); ring.rotation.x = -Math.PI / 2; ring.renderOrder = 12;
    const halo = new THREE.Mesh(haloGeo, new THREE.MeshBasicMaterial({ color: 0xf3d79e, transparent: true, opacity: 0.32, depthWrite: false, toneMapped: false })); halo.rotation.x = -Math.PI / 2; halo.renderOrder = 11;
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.14, 18), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }));
    hit.position.y = 0.07; hit.userData.wpId = w.id; hit.renderOrder = 10;
    g.add(ring, halo, hit);
    g.userData = { ring, halo, base: 1, phase: i * 0.7 };
    scene.add(g); rings.push(g); ringHits.push(hit);
  });
}

/* ------------------------------------------------------------------ teleport */
function applyPose(w) {
  player.x = w.x; player.y = w.y; player.yaw = w.yaw; player.pitch = w.pitch ?? -0.035;
  velF = velS = 0; bobAmp = 0;
  updateRoom(true); updateCompass();
}
function teleport(w, { animate = true } = {}) {
  if (!ready || teleporting) return;
  if (typeof w === 'string') w = WP_BY_ID[w];
  if (!w) return;
  if (xr.active) {
    xr.x = w.x; xr.y = w.y; xr.yaw = w.yaw; applyPose(w);
    return;
  }
  if (!animate || reducedMotion.matches) { applyPose(w); return; }
  teleporting = true;
  veil.classList.add('is-on'); stage.classList.add('is-fading');
  setTimeout(() => {
    applyPose(w);
    veil.classList.remove('is-on'); stage.classList.remove('is-fading');
    setTimeout(() => { teleporting = false; }, 280);
  }, 250);
}

/* ------------------------------------------------------------------ scene */
/** The canvas fills the stage (not the whole window); render at the stage's own aspect
    so the first-person view is never stretched between the topbar and the dock. */
function viewportSize() {
  const w = stage ? stage.clientWidth : 0;
  const h = stage ? stage.clientHeight : 0;
  return { w: w || window.innerWidth || 1, h: h || window.innerHeight || 1 };
}
function initScene() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  renderer.xr.enabled = true;
  renderer.xr.setReferenceSpaceType('local-floor');

  scene = new THREE.Scene();
  const sky = new THREE.Color('#d5c3aa');
  scene.background = sky;
  scene.fog = new THREE.Fog(sky, 16, 46);

  const initial = viewportSize();
  camera = new THREE.PerspectiveCamera(72, initial.w / initial.h, 0.05, 90);
  camera.rotation.order = 'YXZ';
  rig = new THREE.Group();
  scene.add(rig);
  rig.add(camera);
  camera.position.set(player.x, EYE_HEIGHT, -player.y);
  camera.rotation.set(player.pitch, player.yaw, 0);

  try {
    pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new RoomEnvironment();
    scene.environment = pmrem.fromScene(envScene, 0.035).texture;
    scene.environmentIntensity = 0.46;
    envScene.traverse((o) => { if (o.isMesh) { o.geometry?.dispose?.(); if (o.material) o.material.dispose?.(); } });
  } catch (e) { console.warn('Environment map unavailable.', e); }

  scene.add(new THREE.HemisphereLight(0xfff1dc, 0x776655, 0.42));
  const sun = new THREE.DirectionalLight(0xffe2bd, 2.05);
  sun.position.set(-5.5, 8.5, 8.0);
  sun.target.position.set(3.4, 0.4, -5.2);
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xdfe9ff, 0.36);
  fill.position.set(7, 6, -10); scene.add(fill);

  // exterior ground so the roofless home sits on a horizon
  const ground = new THREE.Mesh(new THREE.CircleGeometry(70, 48), new THREE.MeshStandardMaterial({ color: 0xc7b49b, roughness: 1, metalness: 0 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.075; scene.add(ground);

  // WebXR controllers & pointer rays
  for (let i = 0; i < 2; i++) {
    const c = renderer.xr.getController(i);
    const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1)]);
    const line = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0xf0d49c, transparent: true, opacity: 0.85, depthTest: false }));
    line.scale.z = 5.5; line.renderOrder = 999;
    c.add(line);
    c.addEventListener('selectstart', onControllerSelect);
    rig.add(c);
    controllers.push(c);
  }

  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onResize);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(onResize).observe(stage);
  onResize();
}

function onResize() {
  if (!renderer) return;
  const { w, h } = viewportSize();
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
  if (!renderer.xr.isPresenting) renderer.setSize(w, h, false);
}

function setupModel(gltf) {
  model = gltf.scene; model.updateMatrixWorld(true);
  let meshes = 0;
  model.traverse((o) => {
    if (!o.isMesh) return; meshes++;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    mats.forEach((m) => {
      if (!m) return;
      if ('envMapIntensity' in m) m.envMapIntensity = 0.62;
      if (m.isMeshPhysicalMaterial) {
        if (typeof m.clearcoat === 'number') m.clearcoat = Math.min(m.clearcoat, 0.5);
        if (typeof m.sheen === 'number') m.sheen = Math.min(m.sheen, 0.3);
      }
      if (m.transparent) { m.depthWrite = false; m.side = THREE.DoubleSide; }
      m.needsUpdate = true;
    });
  });
  scene.add(model);
  buildRings();
  ready = true;
  stage.dataset.ready = 'true';
  stage.dataset.state = 'ready';
  stage.setAttribute('aria-busy', 'false');
  loadingEl.classList.add('is-done');
  updateRoom(true); updateCompass();
  onResize();
  window.__vr && (window.__vr.meshes = meshes);
  // The brief lives on the cover; entering goes straight to walking, with focus on the canvas.
  canvas.focus({ preventScroll: true });
}

function setProgress(pct) {
  const p = clamp(Math.round(pct), 0, 100);
  const pctEl = $('#vr-load-pct'), bar = $('#vr-load-bar');
  if (pctEl) pctEl.textContent = String(p);
  if (bar) bar.style.width = p + '%';
}
function showError(msg) {
  loadingFailed = true;
  stage.dataset.state = 'error';
  stage.setAttribute('aria-busy', 'false');
  loadingEl.classList.add('is-done');
  if (errorEl) { errorEl.hidden = false; const t = $('#vr-error-text'); if (t && msg) t.textContent = msg; }
  const retry = $('#vr-retry-btn');
  if (retry) { try { retry.focus({ preventScroll: true }); } catch (_) { /* ignore */ } }
}
function loadModel() {
  if (modelLoading || ready) return;
  modelLoading = true;
  if (errorEl) errorEl.hidden = true;
  loadingEl.classList.remove('is-done');
  stage.dataset.state = 'loading';
  stage.setAttribute('aria-busy', 'true');
  setProgress(0);
  const url = new URL('./assets/model/flat-plan.glb', window.location.href).href;
  const FALLBACK_BYTES = 7716428;
  let loader;
  try { loader = new GLTFLoader(); } catch (e) { modelLoading = false; showError('瀏覽器未能初始化 3D 載入器：' + (e.message || e)); return; }
  loader.load(url, (gltf) => {
    modelLoading = false;
    try { setupModel(gltf); } catch (e) { console.error(e); showError('模型載入後處理失敗：' + (e.message || e)); }
  }, (evt) => {
    if (evt && evt.lengthComputable && evt.total) setProgress((evt.loaded / evt.total) * 100);
    else if (evt && evt.loaded) setProgress(Math.min(95, evt.loaded / FALLBACK_BYTES * 100));
  }, (err) => {
    modelLoading = false;
    console.error('GLB load failed', err);
    showError('未能讀取 assets/model/flat-plan.glb。請檢查網絡後重試；若你以 file:// 開啟，請改用本機 HTTP 伺服器或線上網址。');
  });
}

/* ------------------------------------------------------------------ input: look, walk, joystick */
const drag = { id: null, x: 0, y: 0 };
canvas.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  if (drag.id !== null) return;
  drag.id = e.pointerId; drag.x = e.clientX; drag.y = e.clientY;
  try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
  canvas.style.cursor = 'grabbing';
});
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  drag.x = e.clientX; drag.y = e.clientY;
  const sens = e.pointerType === 'touch' ? 0.0042 : 0.0030;
  player.yaw -= dx * sens;
  player.pitch = clamp(player.pitch - dy * sens * 0.85, -1.05, 1.05);
  updateCompass();
});
function endDrag(e) {
  if (e.pointerId !== drag.id) return;
  drag.id = null; canvas.style.cursor = 'grab';
  try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
}
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

function initJoystick() {
  const el = $('#vr-joystick'), knob = $('#vr-joystick-knob');
  if (!el || !knob) return;
  joy.el = el; joy.knob = knob;
  const reset = () => { joy.active = false; joy.id = null; joy.x = 0; joy.y = 0; knob.style.transform = 'translate(0px, 0px)'; };
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault(); e.stopPropagation();
    if (joy.active) return;
    const r = el.getBoundingClientRect();
    joy.cx = r.left + r.width / 2; joy.cy = r.top + r.height / 2; joy.radius = r.width * 0.33;
    joy.active = true; joy.id = e.pointerId;
    try { el.setPointerCapture(e.pointerId); } catch (_) {}
    moveJoy(e);
  });
  const moveJoy = (e) => {
    if (!joy.active || e.pointerId !== joy.id) return;
    let dx = e.clientX - joy.cx, dy = e.clientY - joy.cy;
    const len = Math.hypot(dx, dy), max = joy.radius;
    if (len > max) { dx = dx / len * max; dy = dy / len * max; }
    joy.x = dx / max; joy.y = dy / max;
    knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  };
  el.addEventListener('pointermove', (e) => { e.preventDefault(); moveJoy(e); });
  el.addEventListener('pointerup', (e) => { e.preventDefault(); e.stopPropagation(); reset(); });
  el.addEventListener('pointercancel', reset);
  el.addEventListener('lostpointercapture', reset);
}

const MOVE_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyQ', 'KeyE', 'ShiftLeft', 'ShiftRight']);
const modalOpen = () => !!document.querySelector('dialog[open]');
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (modalOpen()) return;
  const tag = (e.target && e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  if (e.code && e.code.startsWith('Digit')) {
    const idx = Number(e.code.slice(5)) - 1;
    if (idx >= 0 && idx < WAYPOINTS.length) { e.preventDefault(); teleport(WAYPOINTS[idx], { animate: true }); return; }
  }
  if (e.code === 'KeyR') { if (ready) { e.preventDefault(); teleport(WAYPOINTS[0], { animate: true }); } return; }
  if (MOVE_KEYS.has(e.code)) { e.preventDefault(); keys.add(e.code); }
});
window.addEventListener('keyup', (e) => { keys.delete(e.code); });
window.addEventListener('blur', () => { keys.clear(); velF = velS = 0; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { keys.clear(); } });

/* ------------------------------------------------------------------ desktop first-person update */
function updateDesktop(dt) {
  if (modalOpen() || teleporting) { velF = damp(velF, 0, 10, dt); velS = damp(velS, 0, 10, dt); return; }
  let turn = 0;
  if (keys.has('KeyQ')) turn += 1;
  if (keys.has('KeyE')) turn -= 1;
  if (turn) { player.yaw += turn * 1.85 * dt; updateCompass(); }

  let fwd = 0, strafe = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) fwd += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) fwd -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) strafe += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) strafe -= 1;
  if (joy.active) { fwd += -joy.y; strafe += joy.x; }
  const inLen = Math.hypot(fwd, strafe);
  if (inLen > 1) { fwd /= inLen; strafe /= inLen; }
  const sprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const speed = sprint ? 2.45 : 1.48;
  velF = damp(velF, fwd * speed, 11, dt);
  velS = damp(velS, strafe * speed, 11, dt);
  if (Math.abs(velF) > 0.005 || Math.abs(velS) > 0.005) {
    const fx = -Math.sin(player.yaw), fy = Math.cos(player.yaw);
    const rx = Math.cos(player.yaw), ry = Math.sin(player.yaw);
    moveActor(player, (fx * velF + rx * velS) * dt, (fy * velF + ry * velS) * dt);
    updateRoom();
  }
  const moving = Math.hypot(velF, velS) > 0.2;
  const targetAmp = moving && !reducedMotion.matches ? 1 : 0;
  bobAmp = damp(bobAmp, targetAmp, 6, dt);
  bobPhase += dt * (sprint ? 11.2 : 8.3) * (moving ? 1 : 0.2);
  const bobY = Math.sin(bobPhase) * 0.016 * bobAmp;
  const bobRoll = Math.sin(bobPhase * 0.5) * 0.0026 * bobAmp;

  rig.position.set(0, 0, 0);
  rig.rotation.set(0, 0, 0);
  camera.position.set(player.x, EYE_HEIGHT + bobY, -player.y);
  camera.rotation.set(player.pitch + Math.sin(bobPhase * 2) * 0.003 * bobAmp, player.yaw, bobRoll);
}

/* ------------------------------------------------------------------ WebXR */
async function detectXR() {
  const btn = $('#vr-xr-btn');
  if (!('xr' in navigator) || !navigator.xr) {
    xr.supported = false; setXrStatus('off', '未偵測到 VR 頭顯：已啟用第一身模式');
    if (btn) btn.hidden = true; return;
  }
  try {
    const ok = await navigator.xr.isSessionSupported('immersive-vr');
    xr.supported = !!ok;
    if (ok) {
      setXrStatus('ready', 'VR 頭顯已就緒 · 點擊「進入 VR」');
      if (btn) { btn.hidden = false; btn.addEventListener('click', enterVR); }
    } else {
      setXrStatus('off', '未偵測到 VR 頭顯：已啟用第一身模式');
      if (btn) btn.hidden = true;
    }
  } catch (e) {
    xr.supported = false;
    setXrStatus('off', '未偵測到 VR 頭顯：已啟用第一身模式');
    if (btn) btn.hidden = true;
  }
}
async function enterVR() {
  if (!xr.supported || xr.active) return;
  if (helpDialog && helpDialog.open) helpDialog.close();
  try {
    const session = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'] });
    renderer.xr.setReferenceSpaceType('local-floor');
    await renderer.xr.setSession(session);
  } catch (err) {
    console.warn('Unable to start XR session', err);
    setXrStatus('error', '未能啟動 VR：' + (err && err.message ? err.message : '未知錯誤') + ' · 已保留第一身模式');
  }
}
function onSessionStart() {
  xr.active = true;
  xr.x = player.x; xr.y = player.y; xr.yaw = player.yaw; xr.stickLatch = false;
  rig.position.set(xr.x, 0, -xr.y); rig.rotation.set(0, 0, xr.yaw);
  document.body.classList.add('xr-active');
  setXrStatus('active', 'VR 進行中 · 指向金色光圈並按扳機傳送 · 搖桿快速轉身');
  keys.clear();
}
function onSessionEnd() {
  xr.active = false;
  document.body.classList.remove('xr-active');
  player.x = xr.x; player.y = xr.y; player.yaw = xr.yaw; player.pitch = 0;
  velF = velS = 0;
  rig.position.set(0, 0, 0); rig.rotation.set(0, 0, 0);
  camera.rotation.order = 'YXZ';
  if (xr.supported) setXrStatus('ready', 'VR 頭顯已就緒 · 點擊「進入 VR」');
  updateRoom(true); updateCompass();
  onResize();
  setTimeout(() => canvas.focus({ preventScroll: true }), 60);
}
function onControllerSelect(event) {
  if (!xr.active) return;
  const controller = event.target;
  tempMatrix.identity().extractRotation(controller.matrixWorld);
  raycaster.ray.origin.setFromMatrixPosition(controller.matrixWorld);
  raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tempMatrix);
  const hits = raycaster.intersectObjects(ringHits, false);
  if (hits.length) {
    const w = WP_BY_ID[hits[0].object.userData.wpId];
    if (w) teleport(w);
  }
}
function updateXR(dt, now) {
  if (!xr.active) return;
  // thumbsticks: horizontal = snap turn (±30°), vertical = forward/back walking with collision
  let moveF = 0, snapDir = 0;
  const session = renderer.xr.getSession();
  if (session && session.inputSources) {
    for (const src of session.inputSources) {
      const gp = src.gamepad; if (!gp || !gp.axes) continue;
      const ax = gp.axes;
      const h = ax.length > 2 ? ax[2] : ax[0];
      const v = ax.length > 3 ? ax[3] : (ax.length > 1 ? ax[1] : 0);
      if (Math.abs(v) > Math.abs(moveF)) moveF = v;
      if (Math.abs(h) > 0.62) snapDir = h > 0 ? -1 : 1;
    }
  }
  if (snapDir !== 0) {
    if (!xr.stickLatch) { xr.stickLatch = true; xr.yaw += snapDir * Math.PI / 6; }
  } else if (moveF > -0.32 && moveF < 0.32) {
    xr.stickLatch = false;
  }
  if (Math.abs(moveF) > 0.22) {
    const scale = Math.abs(moveF) > 0.75 ? 1.55 : 0.85;
    const fx = -Math.sin(xr.yaw), fy = Math.cos(xr.yaw);
    moveActor(xr, fx * (-moveF) * scale * dt, fy * (-moveF) * scale * dt);
    player.x = xr.x; player.y = xr.y;
    updateRoom();
  }
  rig.position.set(xr.x, 0, -xr.y);
  rig.rotation.set(0, 0, xr.yaw);
  updateCompass();
}

/* ------------------------------------------------------------------ rings animation */
function animateRings(now) {
  if (!rings.length) return;
  const t = now * 0.001;
  rings.forEach((g) => {
    const { ring, halo, phase } = g.userData;
    const pulse = reducedMotion.matches ? 1 : 1 + Math.sin(t * 2.1 + phase) * 0.075;
    ring.scale.setScalar(pulse);
    halo.scale.setScalar(reducedMotion.matches ? 1 : 1.05 + Math.sin(t * 1.4 + phase) * 0.08);
    halo.material.opacity = xr.active ? 0.42 : 0.26;
    ring.material.opacity = xr.active ? 0.98 : 0.78;
  });
}

/* ------------------------------------------------------------------ frame loop */
function frame(now) {
  // Generous cap keeps walking speed honest on low-frame-rate devices; moveActor sub-steps prevent tunnelling.
  const dt = Math.min(0.34, Math.max(0.001, (now - lastFrame) / 1000)); lastFrame = now;
  if (!renderer) return;
  if (renderer.xr.isPresenting) {
    updateXR(dt, now); animateRings(now);
    renderer.render(scene, camera);
    return;
  }
  if (xr.active) { xr.active = false; onSessionEnd(); }
  if (ready) { updateDesktop(dt); animateRings(now); }
  else {
    camera.position.set(player.x, EYE_HEIGHT, -player.y);
    camera.rotation.set(player.pitch, player.yaw, 0);
  }
  renderer.render(scene, camera);
}

/* ------------------------------------------------------------------ wire UI */
function wireUi() {
  buildWaypointChips();
  initJoystick();
  const isTouch = window.matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0;
  if (isTouch) { stage.classList.add('is-touch'); root.classList.add('vr-touch'); }

  if (helpDialog) {
    helpDialog.addEventListener('click', (e) => { if (e.target === helpDialog) helpDialog.close(); });
    helpDialog.addEventListener('close', () => {
      if (ready) canvas.focus({ preventScroll: true });
      else if (stage.dataset.state === 'loading') loadingEl?.focus?.({ preventScroll: true });
    });
  }
  const openHelp = () => {
    if (!helpDialog || helpDialog.open) return;
    try { helpDialog.showModal(); } catch (_) { /* ignore if unavailable */ }
  };
  $('#vr-help-btn')?.addEventListener('click', openHelp);
  $('#vr-reset-btn')?.addEventListener('click', () => teleport(WAYPOINTS[0], { animate: true }));
  $('#vr-help-reset')?.addEventListener('click', () => { if (helpDialog && helpDialog.open) helpDialog.close(); teleport(WAYPOINTS[0], { animate: true }); });
  $('#vr-retry-btn')?.addEventListener('click', retryLoad);
  document.addEventListener('keydown', (e) => {
    if (e.key === '?' || e.key === 'h' || e.key === 'H') {
      if (modalOpen()) return;
      if (tagIsEditable(e.target)) return;
      e.preventDefault(); openHelp();
    }
  });
}
function tagIsEditable(t) { const tag = (t && t.tagName || '').toLowerCase(); return tag === 'input' || tag === 'textarea' || tag === 'select'; }

/** Retry in place after a GLB failure; reload only when the WebGL engine itself never started. */
function retryLoad() {
  if (!renderer || !engineStarted) { window.location.reload(); return; }
  loadModel();
}

/* ------------------------------------------------------------------ boot */
function boot() {
  wireUi();
  try {
    initScene();
    renderer.xr.addEventListener('sessionstart', onSessionStart);
    renderer.xr.addEventListener('sessionend', onSessionEnd);
    renderer.setAnimationLoop(frame);
    engineStarted = true;
    loadModel();
    detectXR();
  } catch (e) {
    console.error(e);
    showError('這個瀏覽器似乎未能啟動 WebGL。請更新瀏覽器或啟用硬件加速後再試。');
  }
  window.__vr = {
    get ready() { return ready; },
    get state() {
      const room = ROOMS[getRoom(player.x, player.y)] || {};
      return {
        ready, room: getRoom(player.x, player.y), roomZh: room.zh, player: { x: +player.x.toFixed(3), y: +player.y.toFixed(3), yaw: +player.yaw.toFixed(3), pitch: +player.pitch.toFixed(3) },
        camera: camera ? { x: +camera.position.x.toFixed(3), y: +camera.position.y.toFixed(3), z: +camera.position.z.toFixed(3) } : null,
        bearing: +(((-player.yaw * 180 / Math.PI) % 360 + 360) % 360).toFixed(1),
        xr: { active: xr.active, supported: xr.supported, status: statusText ? statusText.textContent : '', state: statusText ? statusText.dataset.state : '' },
        welcomeOpen: false, helpOpen: !!(helpDialog && helpDialog.open),
        teleporting, keys: Array.from(keys), joy: { x: joy.x, y: joy.y, active: joy.active },
        rings: rings.length, isTouch: stage.classList.contains('is-touch'),
        stageState: stage.dataset.state || '',
        renderer: renderer ? { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles } : null,
      };
    },
    teleport(id) { teleport(id, { animate: false }); },
    isFree, getRoom, waypoints: WAYPOINTS.map((w) => ({ id: w.id, x: w.x, y: w.y, yaw: w.yaw })),
    setLook(yaw, pitch = 0) { player.yaw = yaw; player.pitch = pitch; updateCompass(); },
    openHelp() { if (helpDialog && !helpDialog.open) helpDialog.showModal(); },
  };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
else boot();
