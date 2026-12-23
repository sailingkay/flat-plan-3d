/* Sage & Oak — interactive 3D viewer (three.js r187, locally vendored) */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const stage = $('#stage');
const stageCol = $('#stage-col');
const canvas = $('#scene3d');
const loadingEl = $('#loading');
const errorEl = $('#error');
const errorText = $('#error-text');
const errorTitleEl = $('#error-title');
const toolsEl = $('#tools');
const stageTopEl = $('.stage__top');
const statusEl = $('#viewer-status');
const hotspotsEl = $('#hotspots');
const roomCard = $('#room-card');
const railRoom = $('#rail-room-text');

/* ------------------------------------------------------------------ data */
const ROOM_INFO = {
  foyer: { zh: '玄關', en: 'Entry Foyer', view: 'entry', anchor: [4.62, 1.25, -11.32], tagline: '淺橡木鞋櫃 · 藤編地墊 · 乾花與小燈', desc: '推門而入，淺橡木鞋櫃與藤編地墊把城市留在門外；一抹乾花與暖黃小燈，是回家的第一道問候。' },
  living: { zh: '客廳', en: 'Living Room', view: 'living', anchor: [3.02, 1.3, -9.74], tagline: '森林綠梳化 · 胡桃木格柵背牆 · 琴葉榕', desc: '森林綠天鵝絨梳化背靠胡桃木格柵衣櫃間房牆：R3 把衣櫃身／線帽頂收至 2,400 mm，再加約 50–100 mm 現場裁切胡桃木頂封板（名義填至 2,500 mm）收口；向客廳是胡桃木格柵背牆，向睡房是五扇橡木格柵櫃門。胡桃木茶几與燕麥色地毯圍出柔軟的核心；琴葉榕在窗邊接住午後的日光。' },
  dining: { zh: '餐廳', en: 'Dining Room', view: 'dining', anchor: [5.50, 1.3, -8.74], tagline: '胡桃木餐桌 · 赤陶皮餐椅 · 卡座', desc: '胡桃木餐桌配赤陶皮餐椅，卡座沿牆而設；黃銅燭台與橄欖枝，把每一頓飯都變成小小的儀式。' },
  kitchen: { zh: '廚房', en: 'Kitchen', view: 'kitchen', anchor: [5.92, 1.08, -6.32], tagline: '鼠尾草綠櫥櫃 · 石英石檯面 · 黃銅龍頭', desc: '鼠尾草綠櫥櫃收納於三面石英石檯面之間，黃銅水龍頭與嵌入式雪櫃，讓狹長的廚房依然從容有序。' },
  master: { zh: '主臥', en: 'Master Bedroom', view: 'master', anchor: [2.35, 1.32, -2.62], tagline: '懸浮胡桃木床 · 木格柵衣櫃 · 灣窗書桌', desc: '1.5 米懸浮胡桃木床配燕麥與赤陶床品，木格柵衣櫃沿牆展開；灣窗書桌與落地燈，是閱讀與工作的安靜一隅。' },
  bed1: { zh: '次臥一', en: 'Bedroom One', view: 'bed1', anchor: [1.85, 1.32, -5.35], tagline: 'R3 上下格床 · 下層褥面 +350 · 上層名義 +1,420 · 床褥上限 ≤120 mm', desc: 'R3 人體工學精修的自然橡木上下格床：下層超矮床架 z0.035–0.160（踢腳 z0.004–0.042、抽屜面 z0.050–0.138），薄褥 z0.160–0.350，下層褥面名義 +350 mm；上層承托板 z1.240–1.320，下層褥面至上層板底淨空 890 mm。上層用 100 mm 薄褥（z1.320–1.420），名義褥面 +1,420 mm；床褥上限 ≤120 mm（褥面 ≤+1,440 mm），不可用厚彈簧褥。護欄頂 +1,760 mm → 有效護欄名義 340 mm、最大褥時 ≥320 mm；名義上層褥面至 2,500 mm 結構樓底淨空 1,080 mm。六級木梯與 FCU-03 南牆位置（距床南緣約 1.36 m）不變。' },
  bed2: { zh: '次臥二', en: 'Bedroom Two', view: 'bed2', anchor: [2.20, 1.32, -7.15], tagline: 'R3 衣櫃身 2,400＋裁切頂封板 50–100 · 書檯 962 · 趟門內嵌暗拉手', desc: 'R3 把衣櫃身／線帽頂收至 2,400 mm，另加約 50–100 mm 現場裁切胡桃木頂封板（名義填至 2,500 mm）按最矮天花收口；最矮 <2,450 mm 即 HOLD。客廳面胡桃木格柵、睡房面五扇橡木格柵櫃門不變。地台 +220 mm 上五塊榻榻米與低 futon 不變，升高書檯面由 993 降至絕對 962 mm（離地台板 +742／榻榻米 +730）；E21 維持 540 mm、D06 520 mm。趟門葉 2,316 mm、路軌 z2.365–2.410 不變，改內嵌暗古銅凹槽拉手（連格柵只凸約 4 mm、相對葉面約 13 mm，取消 R2 凸出 36 mm 長桿），取消凸出長黃銅桿。' },
  pbath: { zh: '公衛', en: 'Guest Bath', view: 'pbath', anchor: [4.87, 1.38, -4.62], tagline: '水磨石 · 古銅頂噴花灑 · 洞石檯面', desc: '暖灰水磨石鋪陳淋浴間，古銅色的頂噴花灑與圓鏡，在米白洞石檯面旁構成一處俐落的日常風景。' },
  mbath: { zh: '主衛', en: 'Ensuite Bath', view: 'mbath', anchor: [4.96, 1.25, -2.25], tagline: '玻璃屏風 · 黃銅花灑 · 柚木長凳 · 電動清洗座蓋（provision）', desc: '暖灰水磨石與玻璃屏風之間，黃銅花灑、圓鏡與柚木長凳構成日常。R4 把原有壁掛座廁 provision 成電動清洗座蓋（暖座／溫水清洗／暖風）：保留陶瓷水箱／盆體輪廓，加暖座圈、掀開上蓋、後置主機、黃銅鉸鏈、不銹鋼清洗桿、噴嘴與側控面板。只屬代表幾何，不是型號施工圖；E32 防水 13A 專用插座（z1,100 暫定）＋D4 獨立 16A RCBO 回路＋BW-01 食水支路／防回流；型號、座圈尺寸、鉸鏈孔距、瓷盆兼容、水電及預算全部待定，確認前不可訂購、鑽孔或封牆。' },
};
const VIEWS = {
  overview: { zh: '鳥瞰全屋', pos: [-4.7, 13.6, 7.4], target: [3.55, 0.25, -5.85], fov: 31, chip: true },
  top: { zh: '俯視全屋', pos: [3.66, 25.0, -5.2], target: [3.66, 0.0, -5.95], fov: 30, chip: true },
  // R3: view across the futon, lowered raised desk and 2,400 mm wardrobe fronts of bedroom two
  living: { zh: '客廳', room: 'living', pos: [4.08, 1.52, -9.60], target: [2.2, 0.95, -9.0], fov: 64, chip: true },
  dining: { zh: '餐廳', room: 'dining', pos: [6.38, 1.52, -9.72], target: [5.25, 0.95, -8.35], fov: 64, chip: true },
  kitchen: { zh: '廚房', room: 'kitchen', pos: [4.92, 1.52, -6.30], target: [6.6, 0.95, -6.30], fov: 66, chip: true },
  master: { zh: '主臥', room: 'master', pos: [2.95, 1.50, -1.50], target: [2.25, 0.95, -2.95], fov: 66, chip: true },
  entry: { zh: '玄關', room: 'foyer', pos: [4.62, 1.56, -11.05], target: [4.2, 1.0, -9.1], fov: 66, chip: true },
  bed1: { zh: '次臥一', room: 'bed1', pos: [2.95, 1.50, -4.25], target: [1.25, 0.95, -5.15], fov: 66 },
  bed2: { zh: '次臥二', room: 'bed2', pos: [3.12, 1.62, -6.98], target: [1.45, 0.86, -7.42], fov: 68 },
  pbath: { zh: '公衛', room: 'pbath', pos: [4.86, 1.52, -4.62], target: [5.72, 0.95, -4.42], fov: 68 },
  mbath: { zh: '主衛', room: 'mbath', pos: [4.95, 1.52, -2.32], target: [5.6, 0.98, -3.0], fov: 68 },
};
const CENTER = new THREE.Vector3(3.7, 0.8, -5.8);
const MEP_ORDER = ['power', 'switch', 'data', 'water', 'hvac', 'airflow'];
const MEP_COLORS = { power: '#E2634A', switch: '#4AA3D8', data: '#2D8FD5', water: '#19B5C4', hvac: '#9A6AD0', airflow: '#38B985' };
const MEP_LABELS = { power: '電制', switch: '開關', data: '網口／AP', water: '水機', hvac: '冷氣', airflow: '通風' };

/* ------------------------------------------------------------------ state */
let renderer, scene, camera, controls, pmrem;
let loaded = false, loadingFailed = false;
let layerMeshes = { envelope: [], doors: [], interiors: [], floor: [] };
let layerNodes = { envelope: new Set(), doors: new Set(), interiors: new Set(), floor: new Set() };
let layerOn = { envelope: true, doors: true, interiors: true, floor: true };
let envMaterials = [];
let wallOpacity = 1;
let activeView = 'overview';
let roomTween = null;
let camTween = null;
let activeRoom = null;
let hotspotsVisible = null;
let mepData = null, mepGroups = {}, mepState = {};
let stageRect = { width: 1, height: 1 };
let lastFrame = performance.now();
const hotspotButtons = new Map();

function setStatus(text) { if (statusEl) statusEl.textContent = text; }
const DEFAULT_ERROR_TITLE = '模型暫時未能載入';
function showError(message, title) {
  loadingFailed = true;
  if (loadingEl) loadingEl.classList.add('is-done');
  if (stage) {
    stage.classList.remove('is-booting', 'is-loading', 'is-loaded');
    stage.classList.add('is-error');
    stage.dataset.state = 'error';
  }
  if (errorEl) {
    errorEl.hidden = false;
    if (errorTitleEl) errorTitleEl.textContent = title || DEFAULT_ERROR_TITLE;
    if (errorText && message) errorText.textContent = message;
  }
  setStatus('模型載入失敗。');
}

/* ------------------------------------------------------------------ init scene */
function initScene() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.94;
  renderer.shadowMap.enabled = false;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(30, 1, 0.05, 90);
  camera.position.set(...VIEWS.overview.pos);

  try {
    pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new RoomEnvironment();
    scene.environment = pmrem.fromScene(envScene, 0.035).texture;
    scene.environmentIntensity = 0.5;
    envScene.traverse((o) => { if (o.isMesh) { o.geometry?.dispose?.(); if (o.material) o.material.dispose?.(); } });
  } catch (e) {
    console.warn('Environment map unavailable, falling back to lights only.', e);
  }

  scene.add(new THREE.HemisphereLight(0xfff3df, 0x8b7a66, 0.42));
  const sun = new THREE.DirectionalLight(0xffe5c4, 1.85);
  sun.position.set(-4.5, 9.5, 7.0);
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xdfe9ff, 0.42);
  fill.position.set(7.5, 5.5, -10);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffd9ad, 0.36);
  rim.position.set(1, 4, -12);
  scene.add(rim);

  controls = new OrbitControls(camera, canvas);
  controls.target.set(...VIEWS.overview.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.075;
  controls.rotateSpeed = 0.55;
  controls.zoomSpeed = 0.75;
  controls.panSpeed = 0.7;
  controls.screenSpacePanning = true;
  controls.minDistance = 0.3;
  controls.maxDistance = 26;
  controls.minPolarAngle = 0.06;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.autoRotateSpeed = 1.1;
  controls.update();

  controls.addEventListener('start', () => {
    // A manual drag interrupts any camera flight
    if (camTween) { camTween = null; controls.enabled = true; }
  });

  measureStage();
  const ro = new ResizeObserver(measureStage);
  ro.observe(stage);
  window.addEventListener('resize', measureStage);

  // keyboard orbit for focusable canvas
  canvas.addEventListener('keydown', onCanvasKey);
  canvas.addEventListener('pointerdown', () => { document.body.classList.add('is-dragging-canvas'); });
  window.addEventListener('pointerup', () => { document.body.classList.remove('is-dragging-canvas'); });

  requestAnimationFrame(renderLoop);
}

function measureStage() {
  if (!renderer) return;
  const w = Math.max(1, stage.clientWidth), h = Math.max(1, stage.clientHeight);
  stageRect = { width: w, height: h };
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function onCanvasKey(e) {
  const k = e.key;
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', '_'].includes(k)) return;
  e.preventDefault();
  if (camTween) { camTween = null; controls.enabled = true; }
  const off = camera.position.clone().sub(controls.target);
  const sph = new THREE.Spherical().setFromVector3(off);
  if (k === 'ArrowLeft') sph.theta -= 0.12;
  if (k === 'ArrowRight') sph.theta += 0.12;
  if (k === 'ArrowUp') sph.phi -= 0.09;
  if (k === 'ArrowDown') sph.phi += 0.09;
  if (k === '+' || k === '=') sph.radius = Math.max(controls.minDistance, sph.radius * 0.9);
  if (k === '-' || k === '_') sph.radius = Math.min(controls.maxDistance, sph.radius * 1.1);
  sph.phi = clamp(sph.phi, controls.minPolarAngle, controls.maxPolarAngle);
  camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sph));
  controls.update();
  setStatus('已用鍵盤調整視角。');
  if (controls.autoRotate) setAutoRotate(false);
}

/* ------------------------------------------------------------------ load model */
function classify(name) {
  if (/^(牆體_|窗_|隔斷_)/.test(name)) return 'envelope'; // R3: joinery (衣櫃間房牆_, 趟門_, 上下格床_) falls through to interiors
  if (/^門_/.test(name)) return 'doors';
  if (/^(地台_|地坪_|基座_)/.test(name)) return 'floor';
  return 'interiors';
}

function onModelLoaded(gltf) {
  const model = gltf.scene;
  model.updateMatrixWorld(true);
  let meshes = 0;
  const box = new THREE.Box3();
  model.traverse((o) => {
    if (!o.isMesh) return;
    meshes++;
    // GLTFLoader turns multi-primitive nodes into groups; classify by the top-level node name.
    let top = o;
    while (top.parent && top.parent !== model) top = top.parent;
    const topName = top.name || o.name || '';
    const layer = classify(topName);
    o.userData.layer = layer;
    o.userData.layerNode = topName;
    layerMeshes[layer].push(o);
    // Nested nodes (e.g. a book's pages parented to the book mesh) are objects in their own right.
    layerNodes[layer].add((o.parent && o.parent.isMesh) ? o.uuid : top.uuid);
    box.expandByObject(o);
    // Slightly reduce glare on clearcoat/very rough materials for realtime
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    mats.forEach((m) => {
      if (!m) return;
      if ('envMapIntensity' in m) m.envMapIntensity = 0.64;
      if (m.isMeshPhysicalMaterial) {
        if (typeof m.clearcoat === 'number') m.clearcoat = Math.min(m.clearcoat, 0.55);
        if (typeof m.sheen === 'number') m.sheen = Math.min(m.sheen, 0.35);
      }
      if (m.transparent) { m.depthWrite = false; m.side = THREE.DoubleSide; }
      m.needsUpdate = true;
    });
  });
  scene.add(model);

  // clone envelope materials once so wall opacity can be animated without touching sharing
  const clones = new Map();
  layerMeshes.envelope.forEach((mesh) => {
    const swap = (orig) => {
      if (!clones.has(orig)) {
        const c = orig.clone();
        c.userData.__orig = { opacity: orig.opacity, transparent: orig.transparent, depthWrite: orig.depthWrite };
        clones.set(orig, c);
        envMaterials.push(c);
      }
      return clones.get(orig);
    };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(swap) : swap(mesh.material);
  });

  // counts in the rail
  Object.keys(layerMeshes).forEach((k) => { const el = $(`[data-count="${k}"]`); if (el) el.textContent = layerNodes[k].size; });

  loaded = true;
  stage.dataset.ready = 'true';
  stage.dataset.state = 'ready';
  stage.classList.remove('is-booting', 'is-loading', 'is-error');
  stage.classList.add('is-loaded');
  stageCol.classList.add('is-loaded');
  setStatus(`模型已載入：${meshes} 個網格物件。`);
  setProgress(100);
  setActivePreset('overview', { silent: true });
  updateRailRoom('overview');
  if (controls) controls.update();
}

function setProgress(pct) {
  const p = clamp(Math.round(pct), 0, 100);
  const pctEl = $('#load-pct'), bar = $('#load-bar'), track = $('#load-track');
  if (pctEl) pctEl.textContent = String(p);
  if (bar) bar.style.width = p + '%';
  if (track) track.setAttribute('aria-valuenow', String(p));
}

function loadModel() {
  loadingFailed = false;
  errorEl.hidden = true;
  setProgress(0);
  const url = new URL('./assets/model/flat-plan.glb', window.location.href).href;
  let loader;
  try {
    loader = new GLTFLoader();
  } catch (e) { showError('瀏覽器未能初始化 3D 載入器：' + (e.message || e)); return; }
  loader.load(url, (gltf) => {
    try { onModelLoaded(gltf); loadMep(); } catch (e) { console.error(e); showError('模型載入後處理失敗：' + (e.message || e)); }
  }, (evt) => {
    if (evt && evt.lengthComputable && evt.total) setProgress((evt.loaded / evt.total) * 100);
    else if (evt && evt.loaded) setProgress(Math.min(95, (evt.loaded / 6807560) * 100));
  }, (err) => {
    console.error('GLB load failed', err);
    showError('未能讀取 assets/model/flat-plan.glb。請檢查網絡後重試；若你以 file:// 開啟，請改用本機 HTTP 伺服器或線上網址。', DEFAULT_ERROR_TITLE);
  });
}

/* ------------------------------------------------------------------ camera views */
function setActivePreset(name, { silent = false } = {}) {
  activeView = name;
  $$('.preset-chip').forEach((chip) => chip.setAttribute('aria-pressed', chip.dataset.preset === name ? 'true' : 'false'));
  if (!silent) setStatus(`已切換至${VIEWS[name]?.zh || name}視角。`);
}

function updateRailRoom(viewName) {
  if (!railRoom) return;
  const view = VIEWS[viewName];
  if (view && view.room && ROOM_INFO[view.room]) {
    const info = ROOM_INFO[view.room];
    railRoom.innerHTML = `<b>${info.zh} · ${info.en}</b><span>${info.tagline}</span>`;
  } else if (viewName === 'top') {
    railRoom.innerHTML = '<b>俯視全屋</b><span>由正上方閱讀三房、雙衛、客飯廳與廚房的編排；北向朝上。</span>';
  } else {
  railRoom.innerHTML = '<b>鳥瞰全屋</b><span>三房 · 雙衛 · 約 60.5 m² 室內淨面積（圖面估算）· R4 · 主廁電動清洗坐廁 provision</span>';
  }
}

function showRoom(roomId) {
  const info = ROOM_INFO[roomId];
  if (!info) return;
  activeRoom = roomId;
  $('#room-en').textContent = info.en;
  $('#room-name').textContent = info.zh;
  $('#room-desc').textContent = info.desc;
  roomCard.hidden = false;
  stage.classList.add('has-room');
  hotspotButtons.forEach((btn, id) => btn.classList.toggle('is-active', id === roomId));
}

function hideRoom() {
  activeRoom = null;
  roomCard.hidden = true;
  stage.classList.remove('has-room');
  hotspotButtons.forEach((btn) => btn.classList.remove('is-active'));
}

function flyTo(viewName, { duration, showInfo = true } = {}) {
  const view = VIEWS[viewName];
  if (!view || !camera) return;
  if (controls.autoRotate) setAutoRotate(false);
  setActivePreset(viewName);
  updateRailRoom(viewName);
  if (view.room && showInfo && ROOM_INFO[view.room]) showRoom(view.room); else hideRoom();
  const toPos = new THREE.Vector3(...view.pos), toTgt = new THREE.Vector3(...view.target);
  const reduced = reducedMotion.matches;
  const dur = reduced ? 0 : (duration ?? (viewName === 'overview' ? 1350 : 1150));
  if (dur <= 0) {
    camTween = null;
    camera.position.copy(toPos); controls.target.copy(toTgt); camera.fov = view.fov; camera.updateProjectionMatrix();
    controls.enabled = true; controls.update();
  } else {
    camTween = {
      fromPos: camera.position.clone(), toPos, fromTgt: controls.target.clone(), toTgt,
      fromFov: camera.fov, toFov: view.fov, t0: performance.now(), dur, toView: viewName,
    };
    controls.enabled = false;
  }
  if (view.room) canvas.focus({ preventScroll: true });
}

function setAutoRotate(on) {
  if (!controls) return;
  if (reducedMotion.matches) on = false;
  controls.autoRotate = !!on;
  const btn = $('#btn-auto');
  if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  if (on) {
    // auto-rotate is an overview experience: return to bird's-eye first
    if (activeView !== 'overview') flyTo('overview', { showInfo: false });
    setStatus('自動旋轉已開啟。');
  }
}

/* ------------------------------------------------------------------ hotspots */
function buildHotspots() {
  hotspotsEl.innerHTML = '';
  Object.entries(ROOM_INFO).forEach(([id, info]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'hotspot';
    b.dataset.room = id;
    b.textContent = info.zh;
    b.setAttribute('aria-label', `前往${info.zh}視角`);
    b.tabIndex = -1;
    b.addEventListener('click', () => {
      flyTo(info.view, { showInfo: true });
      b.blur();
    });
    hotspotsEl.appendChild(b);
    hotspotButtons.set(id, b);
  });
}

const _proj = new THREE.Vector3();
function updateHotspots() {
  if (!loaded || !camera) return;
  const dist = camera.position.distanceTo(CENTER);
  const show = dist > 7.2 && !camTween;
  if (show !== hotspotsVisible) {
    hotspotsVisible = show;
    hotspotsEl.classList.toggle('is-visible', show);
    hotspotButtons.forEach((b) => { b.tabIndex = show ? 0 : -1; });
    if (!show && document.activeElement && document.activeElement.classList?.contains('hotspot')) canvas.focus({ preventScroll: true });
  }
  if (!show) return;
  Object.entries(ROOM_INFO).forEach(([id, info]) => {
    const btn = hotspotButtons.get(id);
    if (!btn) return;
    _proj.set(info.anchor[0], info.anchor[1], info.anchor[2]);
    const toCam = _proj.clone().sub(camera.position);
    camera.getWorldDirection(_proj); // reuse _proj for dir (will reset below)
    const dot = toCam.dot(_proj);
    _proj.set(info.anchor[0], info.anchor[1], info.anchor[2]).project(camera);
    const x = (_proj.x * 0.5 + 0.5) * stageRect.width;
    const y = (-_proj.y * 0.5 + 0.5) * stageRect.height;
    const visible = dot > 0 && x > -40 && x < stageRect.width + 40 && y > 30 && y < stageRect.height - 20;
    btn.style.display = visible ? 'inline-flex' : 'none';
    if (visible) {
      // Keep the whole chip inside the stage, below the HUD: edge rooms (e.g. 主衛) must not be
      // clipped on phones, and the top-view 玄關 chip must not cover the R4 badge / HUD buttons.
      const halfW = btn.offsetWidth / 2 || 29;
      const halfH = btn.offsetHeight / 2 || 20;
      const hudBottom = stageTopEl ? stageTopEl.offsetTop + stageTopEl.offsetHeight + 6 : 8;
      const cx = clamp(x, halfW + 8, Math.max(halfW + 8, stageRect.width - halfW - 8));
      const cy = clamp(y, hudBottom + halfH, Math.max(hudBottom + halfH, stageRect.height - halfH - 8));
      btn.style.left = cx.toFixed(1) + 'px';
      btn.style.top = cy.toFixed(1) + 'px';
    }
  });
}

/* ------------------------------------------------------------------ layers & cutaway */
function applyLayerVisibility() {
  $$('.switch-input[data-layer]').forEach((input) => {
    const layer = input.dataset.layer;
    const visible = input.checked;
    layerOn[layer] = visible;
    (layerMeshes[layer] || []).forEach((mesh) => { mesh.visible = visible; });
    if (layer === 'envelope') {
      const slider = $('#wall-alpha');
      if (slider) { slider.disabled = !visible; }
    }
  });
  if (loaded) setStatus('已更新圖層顯示。');
}

function applyWallOpacity(value) {
  wallOpacity = clamp(value, 0.1, 1);
  const out = $('#alpha-out');
  if (out) out.textContent = Math.round(wallOpacity * 100) + '%';
  const slider = $('#wall-alpha');
  if (slider) slider.style.setProperty('--fill', ((wallOpacity - 0.1) / 0.9 * 100).toFixed(1) + '%');
  envMaterials.forEach((mat) => {
    const orig = mat.userData.__orig || { opacity: 1, transparent: false, depthWrite: true };
    const isFully = wallOpacity >= 0.999;
    mat.opacity = orig.opacity * wallOpacity;
    mat.transparent = orig.transparent || !isFully;
    mat.depthWrite = isFully ? orig.depthWrite : false;
    mat.needsUpdate = true;
  });
}

/* ------------------------------------------------------------------ MEP overlay */
function normalizeMep(data) {
  if (!data || typeof data !== 'object') return null;
  const points = [];
  const colorMap = data.category_colors || {};
  const labelMap = data.category_labels || {};
  const alias = (v) => {
    const s = String(v || '').toLowerCase();
    if (/switch|開關/.test(s)) return 'switch';
    if (/power|電制|電力|電源|socket|electrical/.test(s)) return 'power';
    if (/data|網絡|上網|網口|network|lan|elv/.test(s)) return 'data';
    if (/water|水機|廚房水|plumbing/.test(s)) return 'water';
    if (/hvac|冷氣|空調|aircon|air-condition/.test(s)) return 'hvac';
    if (/airflow|氣流|風道|通風|ventil/.test(s)) return 'airflow';
    return null;
  };
  const pushPoint = (p, forcedCat) => {
    if (!p) return;
    const cat = alias(forcedCat ?? p.category ?? p.type ?? p.kind ?? p.system);
    if (!cat) return;
    let x = p.x ?? p.planX ?? (Array.isArray(p) ? p[0] : undefined);
    let y = p.y ?? p.planY ?? (Array.isArray(p) ? p[1] : undefined);
    let z = p.z ?? p.height ?? (Array.isArray(p) ? p[2] : undefined);
    if (typeof x !== 'number' || typeof y !== 'number') return;
    // plan mm → world metres (three.x = planX/1000, three.y = planZ/1000, three.z = -planY/1000)
    if (Math.abs(x) > 100 || Math.abs(y) > 100) { x /= 1000; y /= 1000; if (typeof z === 'number' && Math.abs(z) > 20) z /= 1000; } else if (typeof z === 'number') { z /= 1000; }
    if (typeof z !== 'number' || !isFinite(z)) z = 0.3;
    points.push({ cat, x, y, z, label: p.label || '', id: p.id || '', room: p.room || '' });
  };
  if (Array.isArray(data.points)) data.points.forEach((p) => pushPoint(p));
  if (data.categories && typeof data.categories === 'object') {
    Object.entries(data.categories).forEach(([k, arr]) => {
      if (Array.isArray(arr)) arr.forEach((p) => pushPoint(p, k));
      else if (arr && Array.isArray(arr.points)) arr.points.forEach((p) => pushPoint(p, k));
    });
  }
  if (!points.length) return null;
  const cats = {};
  MEP_ORDER.forEach((c) => {
    const list = points.filter((p) => p.cat === c);
    if (list.length) cats[c] = { count: list.length, color: colorMap[c] || MEP_COLORS[c] || '#d9b978', label: labelMap[c] || MEP_LABELS[c] || c, points: list };
  });
  return { categories: cats, revision: data.revision || '', disclaimer: data.disclaimer || '概念機電協調點位，不是施工圖；所有點位須由持牌承辦商現場核實。', raw: data };
}

function makeDotTexture(color, ring) {
  const s = 128, c = document.createElement('canvas'); c.width = c.height = s;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.16, color); g.addColorStop(0.42, color); g.addColorStop(0.62, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2); ctx.fill();
  if (ring) {
    ctx.strokeStyle = '#fff7e4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.37, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(6,20,16,.75)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.37, 0, Math.PI * 2); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildMepOverlay(normalized) {
  mepData = normalized;
  const chips = $('#mep-chips');
  chips.innerHTML = '';
  Object.entries(normalized.categories).forEach(([cat, info]) => {
    const group = new THREE.Group();
    group.name = `MEP_${cat}`;
    group.visible = false;
    const tex = makeDotTexture(info.color, true);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, sizeAttenuation: true });
    info.points.forEach((p) => {
      const sprite = new THREE.Sprite(mat);
      const big = ['db', 'odu', 'fcu', 'ap', 'elv'].includes(String(p.id || '').toLowerCase());
      const scale = big ? 0.46 : 0.36;
      sprite.scale.set(scale, scale, 1);
      sprite.position.set(p.x, clamp(p.z, 0.06, 2.65) + 0.05, -p.y);
      sprite.renderOrder = 40;
      sprite.userData.mep = { category: cat, ...p };
      group.add(sprite);
    });
    group.renderOrder = 40;
    scene.add(group);
    mepGroups[cat] = group;
    mepState[cat] = false;

    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'mep-chip';
    chip.dataset.mep = cat;
    chip.style.setProperty('--mep', info.color);
    chip.setAttribute('aria-pressed', 'false');
    chip.title = `${info.label}：${info.count} 個概念點位`;
    chip.innerHTML = `<i aria-hidden="true"></i>${info.label}<b>${info.count}</b>`;
    chip.addEventListener('click', () => toggleMepCategory(cat));
    chips.appendChild(chip);
  });
  const block = $('#mep-block');
  block.hidden = false;
  const rev = $('#mep-rev');
  if (rev) rev.textContent = normalized.revision ? normalized.revision.split('·')[0].trim() + ' · ' + Object.values(normalized.categories).reduce((a, c) => a + c.count, 0) + ' 點' : '概念點位';
  const disc = $('#mep-disclaimer');
  if (disc) disc.textContent = normalized.disclaimer;

  // URL parameters: ?mep=1 or ?mep=power,switch
  const raw = new URLSearchParams(location.search).get('mep');
  if (raw) {
    let wanted = [];
    if (raw === '1' || raw === 'all' || raw === 'true') wanted = Object.keys(normalized.categories);
    else wanted = raw.split(',').map((s) => s.trim().toLowerCase()).filter((c) => normalized.categories[c]);
    if (wanted.length) {
      wanted.forEach((cat) => { mepState[cat] = true; mepGroups[cat].visible = true; });
      syncMepChips();
      // land on the top-down view so the overlay reads like a plan
      if (loaded) flyTo('top', { duration: 0, showInfo: false });
      // Make the just-enabled overlay discoverable on phones, where the tools panel starts closed.
      if (toolsEl && !toolsEl.open) toolsEl.open = true;
      setStatus('已開啟 MEP 機電點位疊加。');
    }
  }
}

function toggleMepCategory(cat) {
  if (!mepGroups[cat]) return;
  mepState[cat] = !mepState[cat];
  mepGroups[cat].visible = mepState[cat];
  syncMepChips();
  const activeCount = Object.values(mepState).filter(Boolean).length;
  setStatus(mepState[cat] ? `已顯示${mepData.categories[cat].label}點位。` : `已隱藏${mepData.categories[cat].label}點位。`);
  if (mepState[cat] && activeView === 'overview') flyTo('top', { duration: 1000, showInfo: false });
  if (activeCount === 0 && activeView === 'top') { /* keep the view; user can go back */ }
}

function syncMepChips() {
  $$('.mep-chip[data-mep]').forEach((chip) => chip.setAttribute('aria-pressed', mepState[chip.dataset.mep] ? 'true' : 'false'));
}

async function loadMep() {
  try {
    const res = await fetch(new URL('./assets/data/mep.json', window.location.href).href, { cache: 'no-cache' });
    if (!res.ok) return;
    const data = await res.json();
    const normalized = normalizeMep(data);
    if (normalized) buildMepOverlay(normalized);
  } catch (e) {
    // optional overlay: never surface an error for its absence
    console.info('MEP overlay not available:', e.message || e);
  }
}

/* ------------------------------------------------------------------ render loop */
function renderLoop(now) {
  requestAnimationFrame(renderLoop);
  if (!renderer || !scene || !camera) return;
  const dt = Math.min(0.05, (now - lastFrame) / 1000); lastFrame = now;

  if (camTween) {
    const k = clamp((now - camTween.t0) / camTween.dur, 0, 1);
    const e = easeInOutCubic(k);
    camera.position.lerpVectors(camTween.fromPos, camTween.toPos, e);
    controls.target.lerpVectors(camTween.fromTgt, camTween.toTgt, e);
    camera.fov = THREE.MathUtils.lerp(camTween.fromFov, camTween.toFov, e);
    camera.updateProjectionMatrix();
    camera.lookAt(controls.target);
    if (k >= 1) {
      camTween = null; controls.enabled = true;
      controls.update();
      if (activeView === 'overview' || activeView === 'top') canvas.focus({ preventScroll: true });
    }
  } else if (controls.enabled) {
    controls.update(dt);
    // keep users from losing the apartment entirely
    const t = controls.target;
    const cx = clamp(t.x, -1.6, 9.2), cy = clamp(t.y, 0, 3.0), cz = clamp(t.z, -13.8, 1.8);
    if (cx !== t.x || cy !== t.y || cz !== t.z) {
      const dx = cx - t.x, dy = cy - t.y, dz = cz - t.z;
      t.set(cx, cy, cz); camera.position.x += dx; camera.position.y += dy; camera.position.z += dz;
    }
  }
  renderer.render(scene, camera);
  updateHotspots();
}

/* ------------------------------------------------------------------ UI wiring */
function wireUi() {
  $$('.preset-chip').forEach((chip) => chip.addEventListener('click', () => flyTo(chip.dataset.preset)));
  $('#btn-reset')?.addEventListener('click', () => {
    setAutoRotate(false);
    flyTo('overview');
    $$('.switch-input[data-layer]').forEach((i) => { i.checked = true; });
    applyLayerVisibility();
    const slider = $('#wall-alpha'); if (slider) { slider.value = '100'; applyWallOpacity(1); }
  });
  $('#btn-auto')?.addEventListener('click', () => {
    if (reducedMotion.matches) return;
    setAutoRotate(!controls.autoRotate);
    if (!controls.autoRotate) setStatus('自動旋轉已關閉。');
  });
  $('#btn-retry')?.addEventListener('click', () => { retryLoad(); });
  $('#room-close')?.addEventListener('click', () => { hideRoom(); updateRailRoom(activeView); });
  $$('.switch-input[data-layer]').forEach((input) => input.addEventListener('change', applyLayerVisibility));
  const slider = $('#wall-alpha');
  if (slider) {
    slider.addEventListener('input', () => applyWallOpacity(Number(slider.value) / 100));
  }
  if (reducedMotion.matches) {
    const auto = $('#btn-auto');
    if (auto) { auto.disabled = true; auto.title = '已依系統「減少動態效果」設定停用自動旋轉'; auto.style.opacity = '.45'; }
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (roomCard && !roomCard.hidden) { hideRoom(); updateRailRoom(activeView); }
    }
    if (e.key === '0' && loaded) { setAutoRotate(false); flyTo('overview'); }
    if (e.key === 't' && loaded && document.activeElement === document.body) flyTo('top');
  });
}

/* ------------------------------------------------------------------ boot */
function startExperience() {
  if (stage) {
    stage.classList.remove('is-booting', 'is-error');
    stage.classList.add('is-loading');
    stage.dataset.state = 'loading';
  }
  if (errorEl) errorEl.hidden = true;
  loadingFailed = false;
  setStatus('互動 3D 模型正在載入。');
  try {
    if (!renderer) initScene();
    loadModel();
  } catch (e) {
    console.error(e);
    showError('這個瀏覽器似乎未能啟動 WebGL。請更新瀏覽器或啟用硬件加速後再試；你仍可觀看靜態渲染或師傅圖則。', '未能啟動 3D 檢視');
  }
}

/* Retry after an error: try the model download again when the scene exists,
   otherwise re-attempt WebGL start-up. Keeps the explicit gate as the only way in. */
function retryLoad() {
  setStatus('正在重新載入 3D 模型。');
  if (stage) {
    stage.classList.remove('is-error', 'is-loaded', 'is-booting');
    stage.dataset.ready = 'false';
  }
  if (stageCol) stageCol.classList.remove('is-loaded');
  if (errorEl) errorEl.hidden = true;
  if (loadingFailed && renderer && scene && camera && controls) {
    if (stage) {
      stage.classList.add('is-loading');
      stage.dataset.state = 'loading';
    }
    loadingFailed = false;
    setProgress(0);
    loadModel();
    return;
  }
  startExperience();
}

/* Debug / test hook (no effect on UI). Defined before scene start-up so even a
   WebGL failure still leaves window.__viewer + retry available. */
function defineViewerApi() {
  window.__viewer = {
    get ready() { return loaded; },
    get failed() { return loadingFailed; },
    get state() {
      return {
        activeView, activeRoom, hotspotsVisible,
        camera: camera ? camera.position.toArray().map((n) => +n.toFixed(3)) : null,
        target: controls ? controls.target.toArray().map((n) => +n.toFixed(3)) : null,
        fov: camera ? +camera.fov.toFixed(2) : null,
        autoRotate: controls ? controls.autoRotate : false,
        layers: Object.fromEntries(Object.entries(layerNodes).map(([k, v]) => [k, v.size])),
        visible: Object.fromEntries(Object.entries(layerNodes).map(([k, v]) => [k, layerOn[k] ? v.size : 0])),
        meshes: Object.fromEntries(Object.entries(layerMeshes).map(([k, v]) => [k, v.length])),
        wallOpacity,
        mep: { ...mepState },
        mepLoaded: !!mepData,
        renderer: renderer ? { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles } : null,
      };
    },
    flyTo, setAutoRotate,
    toggleMep: toggleMepCategory,
    toggleLayer(layer, on) { const i = $(`.switch-input[data-layer="${layer}"]`); if (i) { i.checked = on; applyLayerVisibility(); } },
    setWallOpacity(v) { const s = $('#wall-alpha'); if (s) { s.value = String(v * 100); applyWallOpacity(v); } },
    retry: retryLoad,
  };
}

function boot() {
  buildHotspots();
  wireUi();
  defineViewerApi();
  startExperience();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
else boot();
