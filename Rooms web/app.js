import * as THREE from "./vendor/three.module.min.js";
import { HDRLoader } from "./vendor/HDRLoader.js";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const backgroundCanvas = $("#backgroundCanvas");
const canvas = $("#sceneCanvas");
const bloomCanvas = $("#bloomCanvas");
const viewerCanvas = $("#viewerCanvas");
const viewerStage = $(".viewer-stage");
const workspace = $(".workspace");
const sidebar = $(".sidebar");
const sidebarResizeHandle = $("#sidebarResizeHandle");
const gradientOverlay = $("#gradientOverlay");

const controls = {
  fpsReadout: $("#fpsReadout"),
  symmetryToggle: $("#symmetryToggle"),
  orthographicToggle: $("#orthographicToggle"),
  cameraViewButtons: $$("[data-camera-view]"),
  startScene: $("#startScene"),
  boxRoomControls: $("#boxRoomControls"),
  sphereMeasureControls: $("#sphereMeasureControls"),
  roomWidth: $("#roomWidth"),
  roomDepth: $("#roomDepth"),
  boxShell: $("#boxShell"),
  wallHeight: $("#wallHeight"),
  wallShell: $("#wallShell"),
  boxChamferEnabled: $("#boxChamferEnabled"),
  boxChamferAmount: $("#boxChamferAmount"),
  boxChamferSegments: $("#boxChamferSegments"),
  boxFloorChamferEnabled: $("#boxFloorChamferEnabled"),
  floorClosed: $("#floorClosed"),
  toggleCeiling: $("#toggleCeiling"),
  ceilingWidth: $("#ceilingWidth"),
  ceilingDepth: $("#ceilingDepth"),
  sphereRadius: $("#sphereRadius"),
  sphereRoomOptions: $("#sphereRoomOptions"),
  sphereThickness: $("#sphereThickness"),
  sphereSegments: $("#sphereSegments"),
  sphereFloorEnabled: $("#sphereFloorEnabled"),
  sphereFloorShellRow: $("#sphereFloorShellRow"),
  sphereFloorShell: $("#sphereFloorShell"),
  sphereGlassControls: $("#sphereGlassControls"),
  glassBlur: $("#glassBlur"),
  glassBlurOut: $("#glassBlurOut"),
  addSphereOpening: $("#addSphereOpening"),
  placeSphereOpening: $("#placeSphereOpening"),
  openingLong: $("#openingLong"),
  openingShort: $("#openingShort"),
  openingLongOut: $("#openingLongOut"),
  openingShortOut: $("#openingShortOut"),
  openingList: $("#openingList"),
  wallWindowPopover: $("#wallWindowPopover"),
  windowWidth: $("#windowWidth"),
  windowHeight: $("#windowHeight"),
  windowEditControls: $("#windowEditControls"),
  centerWindow: $("#centerWindow"),
  windowOffsetX: $("#windowOffsetX"),
  windowOffsetY: $("#windowOffsetY"),
  windowOffsetXOut: $("#windowOffsetXOut"),
  windowOffsetYOut: $("#windowOffsetYOut"),
  removeWindow: $("#removeWindow"),
  wallSurfaceControls: $("#wallSurfaceControls"),
  removeWall: $("#removeWall"),
  addWall: $("#addWall"),
  chamferEditControls: $("#chamferEditControls"),
  chamferEditAmount: $("#chamferEditAmount"),
  chamferEditSegments: $("#chamferEditSegments"),
  applyChamferAll: $("#applyChamferAll"),
  lookSurface: $("#lookSurface"),
  placeWindow: $("#placeWindow"),
  domeHdriControls: $("#domeHdriControls"),
  loadHdri: $("#loadHdri"),
  defaultHdri: $("#defaultHdri"),
  hdriInput: $("#hdriInput"),
  hdriName: $("#hdriName"),
  domeRotation: $("#domeRotation"),
  domeRotationOut: $("#domeRotationOut"),
  sunYaw: $("#sunYaw"),
  sunPitch: $("#sunPitch"),
  sunIntensity: $("#sunIntensity"),
  sunYawOut: $("#sunYawOut"),
  sunPitchOut: $("#sunPitchOut"),
  sunIntensityOut: $("#sunIntensityOut"),
  globalFill: $("#globalFill"),
  lightingContrast: $("#lightingContrast"),
  bloomStrength: $("#bloomStrength"),
  globalFillOut: $("#globalFillOut"),
  lightingContrastOut: $("#lightingContrastOut"),
  bloomStrengthOut: $("#bloomStrengthOut"),
  wireframeMode: $("#wireframeMode"),
  wireframeColor: $("#wireframeColor"),
  wireframeLines: $("#wireframeLines"),
  windowCutLines: $("#windowCutLines"),
  gridVisible: $("#gridVisible"),
  gridSegments: $("#gridSegments"),
  gridSegmentsOut: $("#gridSegmentsOut"),
  addChair: $("#addChair"),
  addTable: $("#addTable"),
  addBlock: $("#addBlock"),
  addPanel: $("#addPanel"),
  objectList: $("#objectList"),
  sizeX: $("#sizeX"),
  sizeY: $("#sizeY"),
  sizeZ: $("#sizeZ"),
  posX: $("#posX"),
  posYRow: $("#posYRow"),
  posY: $("#posY"),
  posZ: $("#posZ"),
  sizeXOut: $("#sizeXOut"),
  sizeYOut: $("#sizeYOut"),
  sizeZOut: $("#sizeZOut"),
  posXOut: $("#posXOut"),
  posYOut: $("#posYOut"),
  posZOut: $("#posZOut"),
  yaw: $("#yaw"),
  pitch: $("#pitch"),
  roll: $("#roll"),
  yawOut: $("#yawOut"),
  pitchOut: $("#pitchOut"),
  rollOut: $("#rollOut"),
  sliceEnabled: $("#sliceEnabled"),
  sliceIncludeFloorRow: $("#sliceIncludeFloorRow"),
  sliceIncludeFloor: $("#sliceIncludeFloor"),
  sliceCapButtons: $$("[data-slice-cap]"),
  sliceOffset: $("#sliceOffset"),
  sliceYaw: $("#sliceYaw"),
  slicePitch: $("#slicePitch"),
  sliceRoll: $("#sliceRoll"),
  sliceOffsetOut: $("#sliceOffsetOut"),
  sliceYawOut: $("#sliceYawOut"),
  slicePitchOut: $("#slicePitchOut"),
  sliceRollOut: $("#sliceRollOut"),
  groundSnap: $("#groundSnap"),
  clearScene: $("#clearScene"),
  backgroundColor: $("#backgroundColor"),
  gradientToggle: $("#gradientToggle"),
  gradientEdit: $("#gradientEdit"),
  gradientRandom: $("#gradientRandom"),
  gradientStrip: $("#gradientStrip"),
  exportLongEdge: $("#exportLongEdge"),
  exportPreview: $("#exportPreview"),
  exportSvgLines: $("#exportSvgLines"),
  exportFbx: $("#exportFbx"),
  dockFrame: $("#dockFrame"),
};

const BACKGROUND_PRESETS = [
  { key: "#ffffff", label: "bg: white" },
  { key: "#000000", label: "bg: black" },
];

const FRAME_OPTIONS = {
  landscape: { aspect: 16 / 9, label: "16:9" },
  portrait: { aspect: 9 / 16, label: "9:16" },
  square: { aspect: 1, label: "1:1" },
};

const CAMERA_VIEW_PRESETS = {
  "iso-right": { azimuth: -45, elevation: 35 },
  "iso-right-reverse": { azimuth: 135, elevation: 35 },
  "iso-left": { azimuth: -135, elevation: 35 },
  "iso-left-reverse": { azimuth: 45, elevation: 35 },
  "top-right": { azimuth: -45, elevation: 68 },
  "top-right-reverse": { azimuth: 135, elevation: 68 },
  "top-left": { azimuth: -135, elevation: 68 },
  "top-left-reverse": { azimuth: 45, elevation: 68 },
  right: { azimuth: 0, elevation: 6 },
  "right-reverse": { azimuth: 90, elevation: 6 },
  left: { azimuth: 180, elevation: 6 },
  "left-reverse": { azimuth: -90, elevation: 6 },
};

const BOX_WALL_SURFACES = ["back", "front", "left", "right"];

const ASSET_PRESETS = {
  chair: { label: "CHAIR", width: 1.35, height: 1.85, depth: 1.35 },
  table: { label: "TABLE", width: 2.8, height: 1.15, depth: 1.55 },
  block: { label: "BLOCK", width: 2.4, height: 1.4, depth: 1.6 },
  panel: { label: "PANEL", width: 3.2, height: 2.2, depth: 0.35 },
};

const DEFAULT_BACKGROUND_GRADIENT = {
  enabled: false,
  startX: 0.18,
  startY: 0.86,
  endX: 0.8,
  endY: 0.18,
  stops: [
    { id: "start", color: "#d29595", alpha: 1, position: 0.11 },
    { id: "mid", color: "#aaa26f", alpha: 1, position: 0.41 },
    { id: "end", color: "#982525", alpha: 1, position: 0.96 },
  ],
};

const state = {
  sceneStarted: true,
  room: {
    width: 10,
    depth: 8,
    height: 4.2,
    boxShell: 0.25,
    wallShell: 0.25,
    chamferEnabled: false,
    chamferAmount: 0.35,
    chamferSegments: 8,
    chamferOverrides: {},
    floorChamferEnabled: false,
    floorClosed: true,
    ceilingEnabled: false,
    ceilingWidth: 10,
    ceilingDepth: 8,
    shape: "box",
    sphereRadius: 5,
    sphereMaterial: "wall",
    sphereThickness: 0.25,
    sphereSegments: 256,
    sphereFloorEnabled: true,
    sphereFloorShell: 0.25,
    glassBlur: 0.32,
    openings: [],
    boxOpenings: [],
    removedWalls: [],
    selectedBoxOpeningId: null,
    nextBoxOpeningId: 1,
    hoverSurface: null,
    hoverMissingSurface: null,
    selectedSurface: null,
    selectedMissingSurface: null,
    placingWindow: false,
    pendingWindow: null,
    draftWindow: null,
    draftOpening: null,
    pointerWallHit: null,
    pointerMissingWallHit: null,
    pointerSliceCapHit: null,
    pointerChamferHit: null,
    pointerOpeningId: null,
    pointerSliceCapOpeningId: null,
    pointerSphereDirection: null,
    pointerSphereOpeningId: null,
    selectedOpeningId: null,
    nextOpeningId: 1,
    placingOpening: false,
    openingDragActive: false,
    hoverSliceCap: false,
    selectedSliceCap: false,
    selectedSliceCapOpeningId: null,
    placingSliceCapPatch: false,
    hoverChamferId: null,
    selectedChamferId: null,
  },
  objects: [],
  selectedId: null,
  nextId: 1,
  viewScale: 1,
  framePreset: null,
  imageExport: {
    format: "png",
    dpi: 72,
    longEdge: 1600,
    scale: 1,
  },
  background: {
    color: "#ffffff",
    gradient: structuredClone(DEFAULT_BACKGROUND_GRADIENT),
    editGradient: false,
    selectedStopId: "mid",
  },
  slice: {
    enabled: false,
    includeBoxFloor: true,
    offset: 0,
    yaw: 0,
    pitch: 0,
    roll: 0,
    capMode: "none",
    capOpenings: [],
    nextCapOpeningId: 1,
    draftCapOpening: null,
    pendingCapOpening: null,
  },
  environment: {
    texture: null,
    reflectionTexture: null,
    reflectionTarget: null,
    name: "forest sky sun",
    objectUrl: null,
    rotation: 0,
  },
  lighting: {
    sunYaw: 45,
    sunPitch: 52,
    sunIntensity: 3.2,
    globalFill: 1.6,
    contrast: 1,
    bloom: 0,
  },
  display: {
    wireframe: true,
    edgeLines: true,
    windowCutLines: true,
    gridVisible: true,
    gridSegments: 10,
    wireframeColor: "#111111",
  },
  symmetry: {
    enabled: false,
  },
  camera: {
    azimuth: -Math.PI * 0.74,
    elevation: 0.46,
    radius: 16,
    target: new THREE.Vector3(0, 1.7, 0),
    orthographic: false,
    viewPreset: null,
    dragging: false,
    dragMode: "orbit",
    dragX: 0,
    dragY: 0,
    moved: false,
    orbitSpeed: 1,
    panSpeed: 1,
    zoomSpeed: 1,
  },
  gradientDrag: null,
  lastFrame: performance.now(),
  fps: 0,
  needsRender: true,
};

const UNDO_LIMIT = 80;
const undoStack = [];
let restoringUndo = false;

const renderer = new THREE.WebGLRenderer({
  alpha: true,
  antialias: true,
  canvas,
  preserveDrawingBuffer: true,
});
const bloomContext = bloomCanvas?.getContext("2d") || null;
const backgroundContext = backgroundCanvas?.getContext("2d") || null;
renderer.setClearColor(0x000000, 0);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.localClippingEnabled = true;
const pmremGenerator = new THREE.PMREMGenerator(renderer);
pmremGenerator.compileEquirectangularShader();

const scene = new THREE.Scene();
const perspectiveCamera = new THREE.PerspectiveCamera(38, 1, 0.1, 1000);
const orthographicCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 2200);
let camera = perspectiveCamera;
const roomGroup = new THREE.Group();
const objectGroup = new THREE.Group();
const environmentGroup = new THREE.Group();
const sliceGroup = new THREE.Group();
const slicePlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);
const sliceVisual = new THREE.Mesh(
  new THREE.PlaneGeometry(1, 1),
  new THREE.MeshBasicMaterial({
    color: 0x111111,
    opacity: 0.13,
    side: THREE.DoubleSide,
    transparent: true,
  })
);
const sliceVisualWire = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 1)),
  makeLineMaterial(0.62)
);
sliceGroup.add(sliceVisual, sliceVisualWire);
sliceGroup.visible = false;
const selectedBox = new THREE.BoxHelper(new THREE.Object3D(), 0x111111);
selectedBox.visible = false;
scene.add(environmentGroup, roomGroup, objectGroup, selectedBox, sliceGroup);

const ambient = new THREE.HemisphereLight(0xffffff, 0xdadada, 1.25);
const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
keyLight.position.set(6, 8, 5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 0.5;
keyLight.shadow.camera.far = 80;
keyLight.shadow.camera.left = -18;
keyLight.shadow.camera.right = 18;
keyLight.shadow.camera.top = 18;
keyLight.shadow.camera.bottom = -18;
keyLight.shadow.bias = -0.00018;
keyLight.shadow.normalBias = 0.028;
keyLight.shadow.radius = 4;
scene.add(ambient, keyLight);

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function clamp01(value) {
  return clamp(value, 0, 1);
}

function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

function radToDeg(rad) {
  return (rad * 180) / Math.PI;
}

function normalizeAngle(deg) {
  return ((Math.round(deg) % 360) + 360) % 360;
}

function normalizeSignedAngle(deg) {
  return ((((deg + 180) % 360) + 360) % 360) - 180;
}

function normalizeRadians(rad) {
  return ((((rad + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
}

function snapStep(value, step) {
  return Math.round(value / step) * step;
}

function createGradientStopId() {
  return `stop-${Math.random().toString(36).slice(2, 10)}`;
}

function hexToRgb(hex) {
  const normalized = hex.replace("#", "");
  const compact =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => `${char}${char}`)
          .join("")
      : normalized;
  const value = Number.parseInt(compact, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

function hexColorValue(hex, fallback = 0x111111) {
  const value = Number.parseInt(String(hex).replace("#", ""), 16);
  return Number.isFinite(value) ? value : fallback;
}

function applyUiTheme() {
  const paper = "#ffffff";
  const ink = "#171717";
  const { r, g, b } = hexToRgb(ink);
  document.documentElement.style.setProperty("--paper", paper);
  document.documentElement.style.setProperty("--ink", ink);
  document.documentElement.style.setProperty("--muted", ink);
  document.documentElement.style.setProperty("--line", ink);
  document.documentElement.style.setProperty("--hairline", ink);
  document.documentElement.style.setProperty("--field", paper);
  document.documentElement.style.setProperty("--chrome", paper);
  document.documentElement.style.setProperty("--shadow", `rgba(${r}, ${g}, ${b}, 0.14)`);
}

function contourColor() {
  return hexColorValue(state.display.wireframeColor);
}

function showSceneLines() {
  return state.display.edgeLines !== false;
}

function showWindowCutLines() {
  return showSceneLines() && state.display.windowCutLines !== false;
}

function showOutlineLines() {
  return state.display.wireframe || showSceneLines();
}

function showGridLines() {
  return state.display.gridVisible !== false;
}

function makeLineMaterial(opacity = 1) {
  return new THREE.LineBasicMaterial({
    color: contourColor(),
    transparent: opacity < 1,
    opacity,
  });
}

function gradientStopToCss(stop) {
  const { r, g, b } = hexToRgb(stop.color);
  return `rgba(${r}, ${g}, ${b}, ${clamp(stop.alpha, 0, 1)})`;
}

function buildGradientCss(gradient) {
  const angle =
    (Math.atan2(gradient.endY - gradient.startY, gradient.endX - gradient.startX) *
      180) /
      Math.PI +
    90;
  const stops = [...gradient.stops]
    .sort((left, right) => left.position - right.position)
    .map((stop) => `${gradientStopToCss(stop)} ${Math.round(stop.position * 100)}%`)
    .join(", ");
  return `linear-gradient(${angle}deg, ${stops})`;
}

function selectedObject() {
  return state.objects.find((item) => item.id === state.selectedId) || null;
}

function objectFloorY() {
  return state.room.shape === "sphere" ? sphereRadius() : 0;
}

function sphereHasFlatFloor() {
  return state.room.shape === "sphere" && state.room.sphereFloorEnabled !== false;
}

function sphereObjectSurfacePlacement(object) {
  const radius = sphereRadius();
  const center = new THREE.Vector3(0, radius, 0);
  const desired = new THREE.Vector3(
    Number.isFinite(Number(object.x)) ? Number(object.x) : 0,
    Number.isFinite(Number(object.y)) ? Number(object.y) : 0,
    Number.isFinite(Number(object.z)) ? Number(object.z) : 0
  );
  const direction = desired.sub(center);
  if (direction.lengthSq() < 0.0001) {
    direction.set(0, -1, 0);
  }
  direction.normalize();
  const base = center.clone().addScaledVector(direction, radius);
  const normal = center.clone().sub(base).normalize();
  const align = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
  const localRotation = new THREE.Quaternion().setFromEuler(objectRotation(object));
  const quaternion = align.multiply(localRotation);
  return { base, normal, quaternion };
}

function clampObjectToRoom(object) {
  if (state.room.shape === "sphere") {
    object.y ??= 0;
    if (state.room.sphereFloorEnabled === false) {
      return;
    }
    const radius = Math.max(0.2, sphereRadius() - Math.max(object.width, object.depth) * 0.5);
    const length = Math.hypot(object.x, object.z);
    if (length > radius) {
      const scale = radius / length;
      object.x *= scale;
      object.z *= scale;
    }
    return;
  }

  object.x = clamp(object.x, -state.room.width / 2, state.room.width / 2);
  object.z = clamp(object.z, -state.room.depth / 2, state.room.depth / 2);
}

function formatValue(value, digits = 1) {
  return Number(value).toFixed(digits).replace(/\.0$/, "");
}

function readNumber(control, fallback) {
  const raw = String(control?.value ?? "")
    .trim()
    .replace(/\s+/g, "")
    .replace(/,/g, ".");
  const value = Number(raw);
  return Number.isFinite(value) ? value : fallback;
}

function writeControlValue(control, value) {
  if (!control) {
    return;
  }
  if (document.activeElement === control && control.type === "text") {
    return;
  }
  control.value = value;
}

function makeUndoSnapshot() {
  const room = structuredClone(state.room);
  room.hoverSurface = null;
  room.placingWindow = false;
  room.pendingWindow = null;
  room.draftWindow = null;
  room.draftOpening = null;
  room.pointerWallHit = null;
  room.pointerMissingWallHit = null;
  room.pointerSliceCapHit = null;
  room.pointerChamferHit = null;
  room.pointerOpeningId = null;
  room.pointerSliceCapOpeningId = null;
  room.pointerSphereDirection = null;
  room.pointerSphereOpeningId = null;
  room.placingOpening = false;
  room.placingSliceCapPatch = false;
  room.hoverSliceCap = false;
  room.hoverChamferId = null;
  room.openingDragActive = false;
  const slice = structuredClone(state.slice);
  slice.draftCapOpening = null;
  slice.pendingCapOpening = null;

  return {
    room,
    objects: structuredClone(state.objects),
    selectedId: state.selectedId,
    nextId: state.nextId,
    viewScale: state.viewScale,
    framePreset: state.framePreset,
    imageExport: structuredClone(state.imageExport),
    background: structuredClone(state.background),
    slice,
    environment: {
      name: state.environment.name,
      rotation: state.environment.rotation,
    },
    lighting: structuredClone(state.lighting),
    display: structuredClone(state.display),
    symmetry: structuredClone(state.symmetry),
    camera: {
      azimuth: state.camera.azimuth,
      elevation: state.camera.elevation,
      radius: state.camera.radius,
      target: state.camera.target.toArray(),
      orthographic: state.camera.orthographic,
      viewPreset: state.camera.viewPreset,
    },
  };
}

function undoSnapshotKey(snapshot) {
  return JSON.stringify(snapshot);
}

function pushUndoSnapshot() {
  if (restoringUndo) {
    return;
  }
  const snapshot = makeUndoSnapshot();
  const key = undoSnapshotKey(snapshot);
  const previous = undoStack[undoStack.length - 1];
  if (previous && undoSnapshotKey(previous) === key) {
    return;
  }
  undoStack.push(snapshot);
  if (undoStack.length > UNDO_LIMIT) {
    undoStack.shift();
  }
}

function restoreUndoSnapshot(snapshot) {
  restoringUndo = true;
  state.room = structuredClone(snapshot.room);
  state.room.sphereFloorShell ??= 0.25;
  state.room.floorChamferEnabled ??= false;
  state.room.chamferOverrides ??= {};
  state.room.selectedSliceCapOpeningId ??= null;
  state.room.selectedChamferId ??= null;
  state.objects = structuredClone(snapshot.objects);
  state.selectedId = snapshot.selectedId;
  state.nextId = snapshot.nextId;
  state.viewScale = snapshot.viewScale;
  state.framePreset = snapshot.framePreset;
  state.imageExport = structuredClone(snapshot.imageExport);
  state.background = structuredClone(snapshot.background);
  state.slice = structuredClone(snapshot.slice);
  state.slice.capOpenings ??= [];
  state.slice.nextCapOpeningId ??= 1;
  state.slice.draftCapOpening = null;
  state.slice.pendingCapOpening = null;
  state.environment.name = snapshot.environment.name;
  state.environment.rotation = snapshot.environment.rotation;
  state.lighting = structuredClone(snapshot.lighting);
  state.display = structuredClone(snapshot.display);
  state.display.windowCutLines ??= true;
  state.symmetry = structuredClone(snapshot.symmetry || { enabled: false });
  state.camera.azimuth = snapshot.camera.azimuth;
  state.camera.elevation = snapshot.camera.elevation;
  state.camera.radius = snapshot.camera.radius;
  state.camera.target = new THREE.Vector3().fromArray(snapshot.camera.target);
  state.camera.orthographic = Boolean(snapshot.camera.orthographic);
  state.camera.viewPreset = snapshot.camera.viewPreset || null;
  state.gradientDrag = null;

  hideWallWindowPopover();
  document.querySelector(".app-shell")?.classList.remove("placing-window", "placing-opening");
  applyUiTheme();
  applyEnvironmentReflection();
  applyLighting();
  applyDisplaySettings();
  makeRoom();
  syncControlsFromObject();
  renderObjectList();
  updateRoomUi();
  updateBackgroundUi();
  updateLightingUi();
  updateSymmetryUi();
  updateCameraUi();
  updateSliceUi();
  updateSlicePlane();
  updateSceneAvailability();
  applyFrameLayout();
  renderGradientOverlay();
  state.needsRender = true;
  restoringUndo = false;
}

function undoLastChange() {
  const snapshot = undoStack.pop();
  if (!snapshot) {
    return;
  }
  restoreUndoSnapshot(snapshot);
}

function boxCeilingOuterSize(
  width = state.room.width,
  depth = state.room.depth,
  wallShell = state.room.wallShell,
  floorClosed = state.room.floorClosed
) {
  const layout = boxCeilingLayout(width, depth, wallShell, floorClosed);
  return {
    width: layout.width,
    depth: layout.depth,
  };
}

function boxCeilingLayout(
  width = state.room.width,
  depth = state.room.depth,
  wallShell = state.room.wallShell,
  floorClosed = state.room.floorClosed
) {
  const shell = clamp(Number.isFinite(Number(wallShell)) ? Number(wallShell) : 0, 0, 1.2);
  const leftExtra = floorClosed && !isBoxWallRemoved("left") ? shell : 0;
  const rightExtra = floorClosed && !isBoxWallRemoved("right") ? shell : 0;
  const backExtra = floorClosed && !isBoxWallRemoved("back") ? shell : 0;
  const frontExtra = floorClosed && !isBoxWallRemoved("front") ? shell : 0;
  const minX = -width / 2 - leftExtra;
  const maxX = width / 2 + rightExtra;
  const minZ = -depth / 2 - backExtra;
  const maxZ = depth / 2 + frontExtra;
  return {
    width: maxX - minX,
    depth: maxZ - minZ,
    centerX: (minX + maxX) / 2,
    centerZ: (minZ + maxZ) / 2,
  };
}

function activeBoxCeilingLayout(
  width = state.room.width,
  depth = state.room.depth,
  wallShell = state.room.wallShell,
  floorClosed = state.room.floorClosed
) {
  const layout = boxCeilingLayout(width, depth, wallShell, floorClosed);
  if (removedBoxWalls().length > 0) {
    return layout;
  }
  const requestedWidth = Number.isFinite(Number(state.room.ceilingWidth))
    ? Number(state.room.ceilingWidth)
    : layout.width;
  const requestedDepth = Number.isFinite(Number(state.room.ceilingDepth))
    ? Number(state.room.ceilingDepth)
    : layout.depth;
  return {
    ...layout,
    width: clamp(Math.max(requestedWidth, layout.width), layout.width, 28),
    depth: clamp(Math.max(requestedDepth, layout.depth), layout.depth, 28),
    centerX: 0,
    centerZ: 0,
  };
}

function makeMaterial(color, roughness = 0.64) {
  const material = new THREE.MeshStandardMaterial({
    color: state.display.wireframe ? 0xffffff : color,
    metalness: 0.06,
    opacity: state.display.wireframe ? 0.08 : 1,
    roughness,
    transparent: state.display.wireframe,
    wireframe: false,
  });
  material.shadowSide = THREE.DoubleSide;
  return material;
}

function removedBoxWalls() {
  if (!Array.isArray(state.room.removedWalls)) {
    state.room.removedWalls = [];
  }
  state.room.removedWalls = state.room.removedWalls.filter((surface, index, surfaces) =>
    BOX_WALL_SURFACES.includes(surface) && surfaces.indexOf(surface) === index
  );
  return state.room.removedWalls;
}

function isBoxWallRemoved(surface) {
  return removedBoxWalls().includes(surface);
}

function syncCeilingToBoxWallLayout(forceExact = false) {
  const layout = boxCeilingLayout();
  if (forceExact || removedBoxWalls().length > 0) {
    state.room.ceilingWidth = layout.width;
    state.room.ceilingDepth = layout.depth;
  }
  if (controls.ceilingWidth && controls.ceilingDepth) {
    controls.ceilingWidth.min = String(layout.width);
    controls.ceilingDepth.min = String(layout.depth);
    controls.ceilingWidth.value = state.room.ceilingWidth;
    controls.ceilingDepth.value = state.room.ceilingDepth;
  }
}

function boxWallSurfaceLayouts(
  width = state.room.width,
  depth = state.room.depth,
  wallShell = state.room.wallShell,
  floorClosed = state.room.floorClosed
) {
  const thickness = Math.max(0.01, clamp(Number.isFinite(Number(wallShell)) ? Number(wallShell) : 0, 0, 1.2));
  const leftPresent = !isBoxWallRemoved("left");
  const rightPresent = !isBoxWallRemoved("right");
  const backPresent = !isBoxWallRemoved("back");
  const frontPresent = !isBoxWallRemoved("front");

  const xMin = floorClosed && leftPresent ? -width / 2 - thickness : -width / 2;
  const xMax = floorClosed && rightPresent ? width / 2 + thickness : width / 2;
  const zMin = !floorClosed && backPresent ? -depth / 2 + thickness : -depth / 2;
  const zMax = !floorClosed && frontPresent ? depth / 2 - thickness : depth / 2;
  const xCenter = (xMin + xMax) / 2;
  const zCenter = (zMin + zMax) / 2;
  const xSpan = Math.max(0.1, xMax - xMin);
  const zSpan = Math.max(0.1, zMax - zMin);

  return {
    back: {
      axis: "x",
      centerU: xCenter,
      span: xSpan,
      x: xCenter,
      z: floorClosed ? -depth / 2 - thickness / 2 : -depth / 2 + thickness / 2,
    },
    front: {
      axis: "x",
      centerU: xCenter,
      span: xSpan,
      x: xCenter,
      z: floorClosed ? depth / 2 + thickness / 2 : depth / 2 - thickness / 2,
    },
    left: {
      axis: "z",
      centerU: zCenter,
      span: zSpan,
      x: floorClosed ? -width / 2 - thickness / 2 : -width / 2 + thickness / 2,
      z: zCenter,
    },
    right: {
      axis: "z",
      centerU: zCenter,
      span: zSpan,
      x: floorClosed ? width / 2 + thickness / 2 : width / 2 - thickness / 2,
      z: zCenter,
    },
  };
}

function shiftOpeningsForWallLayoutChange(beforeLayouts, afterLayouts) {
  state.room.boxOpenings.forEach((opening) => {
    const before = beforeLayouts?.[opening.surface];
    const after = afterLayouts?.[opening.surface];
    if (!before || !after) {
      return;
    }
    const delta = after.centerU - before.centerU;
    if (Math.abs(delta) > 0.0001) {
      opening.x += delta;
      clampBoxOpeningToRoom(opening);
    }
  });
}

function disposeObject3d(object) {
  object.traverse((child) => {
    if (child.geometry) {
      child.geometry.dispose();
    }
    if (child.material) {
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material) => {
        if (material.map) {
          material.map.dispose();
        }
        if (material.alphaMap) {
          material.alphaMap.dispose();
        }
        material.dispose();
      });
    }
  });
}

function clearGroup(group) {
  while (group.children.length) {
    const child = group.children.pop();
    disposeObject3d(child);
  }
}

function disposeEnvironmentTexture() {
  if (state.environment.reflectionTarget) {
    state.environment.reflectionTarget.dispose();
    state.environment.reflectionTarget = null;
  } else if (state.environment.reflectionTexture) {
    state.environment.reflectionTexture.dispose();
  }
  state.environment.reflectionTexture = null;
  if (state.environment.texture) {
    state.environment.texture.dispose();
    state.environment.texture = null;
  }
  if (state.environment.objectUrl) {
    URL.revokeObjectURL(state.environment.objectUrl);
    state.environment.objectUrl = null;
  }
}

function createDefaultEnvironmentTexture() {
  const envCanvas = document.createElement("canvas");
  envCanvas.width = 1024;
  envCanvas.height = 512;
  const context = envCanvas.getContext("2d");

  const sky = context.createLinearGradient(0, 0, 0, envCanvas.height * 0.72);
  sky.addColorStop(0, "#70b7ff");
  sky.addColorStop(0.45, "#d9efff");
  sky.addColorStop(1, "#fff4ca");
  context.fillStyle = sky;
  context.fillRect(0, 0, envCanvas.width, envCanvas.height);

  const sunX = envCanvas.width * 0.68;
  const sunY = envCanvas.height * 0.25;
  const sunGlow = context.createRadialGradient(sunX, sunY, 8, sunX, sunY, 170);
  sunGlow.addColorStop(0, "rgba(255, 248, 190, 1)");
  sunGlow.addColorStop(0.18, "rgba(255, 224, 122, 0.78)");
  sunGlow.addColorStop(1, "rgba(255, 224, 122, 0)");
  context.fillStyle = sunGlow;
  context.fillRect(0, 0, envCanvas.width, envCanvas.height);

  context.fillStyle = "#fff8bf";
  context.beginPath();
  context.arc(sunX, sunY, 34, 0, Math.PI * 2);
  context.fill();

  const horizon = envCanvas.height * 0.58;
  const mountain = context.createLinearGradient(0, horizon - 80, 0, envCanvas.height);
  mountain.addColorStop(0, "#6b9568");
  mountain.addColorStop(1, "#1e5636");
  context.fillStyle = mountain;
  context.beginPath();
  context.moveTo(0, horizon + 10);
  for (let x = 0; x <= envCanvas.width; x += 64) {
    const y = horizon + Math.sin(x * 0.015) * 22 - Math.random() * 40;
    context.lineTo(x, y);
  }
  context.lineTo(envCanvas.width, envCanvas.height);
  context.lineTo(0, envCanvas.height);
  context.closePath();
  context.fill();

  for (let x = -20; x < envCanvas.width + 20; x += 18) {
    const treeHeight = 56 + Math.random() * 68;
    const baseY = envCanvas.height * (0.72 + Math.random() * 0.18);
    context.fillStyle = `rgba(${20 + Math.random() * 18}, ${72 + Math.random() * 42}, ${38 + Math.random() * 24}, 0.92)`;
    context.beginPath();
    context.moveTo(x, baseY - treeHeight);
    context.lineTo(x - 18, baseY);
    context.lineTo(x + 18, baseY);
    context.closePath();
    context.fill();
    context.fillStyle = "rgba(38, 45, 30, 0.72)";
    context.fillRect(x - 2, baseY - 12, 4, 22);
  }

  const texture = new THREE.CanvasTexture(envCanvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function applyEnvironmentTexture(texture, name, objectUrl = null) {
  disposeEnvironmentTexture();
  state.environment.texture = texture;
  state.environment.name = name;
  state.environment.objectUrl = objectUrl;
  updateEnvironmentReflectionTexture();
  applyEnvironmentReflection();
  rebuildEnvironmentDome();
  if (state.sceneStarted) {
    makeRoom();
    rebuildObjects();
  }
  updateRoomUi();
  updateLightingUi();
}

function sphereRadius() {
  return state.room.sphereRadius;
}

function sphereSegmentCount() {
  return clamp(Math.round(Number(state.room.sphereSegments) || 256), 64, 1536);
}

function spherePrecisionStep() {
  return clamp((Math.PI * 2 * sphereRadius()) / sphereSegmentCount(), 0.005, 0.1);
}

function sphereCenter() {
  const radius = sphereRadius();
  return new THREE.Vector3(0, radius, 0);
}

function openingKind() {
  return state.room.sphereMaterial === "glass" ? "wall" : "window";
}

function getSelectedOpening() {
  return state.room.openings.find((opening) => opening.id === state.room.selectedOpeningId) || null;
}

function getSelectedSliceCapOpening() {
  return state.slice.capOpenings?.find((opening) => opening.id === state.room.selectedSliceCapOpeningId) || null;
}

function directionToAngles(direction) {
  const normalized = direction.clone().normalize();
  return {
    lat: Math.asin(clamp(normalized.y, -1, 1)),
    lon: Math.atan2(normalized.z, normalized.x),
  };
}

function anglesToDirection(lon, lat) {
  const cosLat = Math.cos(lat);
  return new THREE.Vector3(
    Math.cos(lon) * cosLat,
    Math.sin(lat),
    Math.sin(lon) * cosLat
  ).normalize();
}

function sphereOpeningBasis(opening) {
  const direction = anglesToDirection(opening.lon, opening.lat);
  const up = new THREE.Vector3(0, 1, 0);
  let tangentX = new THREE.Vector3().crossVectors(up, direction);
  if (tangentX.lengthSq() < 0.0001) {
    tangentX = new THREE.Vector3(1, 0, 0);
  } else {
    tangentX.normalize();
  }
  const tangentY = new THREE.Vector3().crossVectors(direction, tangentX).normalize();
  return { direction, tangentX, tangentY };
}

function sphereOpeningSegments(opening) {
  const detail = sphereSegmentCount() / 256;
  return {
    x: clamp(Math.ceil((Number(opening.longEdge) || 1) * 24 * detail), 24, 420),
    y: clamp(Math.ceil((Number(opening.shortEdge) || 1) * 24 * detail), 18, 360),
  };
}

function sphereShellSegments(radius, openings = state.room.openings) {
  const userWidth = sphereSegmentCount();
  const userHeight = clamp(Math.ceil(userWidth / 2), 32, 768);
  const activeOpenings = openings.filter((opening) => opening.longEdge > 0 && opening.shortEdge > 0);
  if (!activeOpenings.length) {
    return { width: userWidth, height: userHeight };
  }
  const smallestOpening = activeOpenings.reduce(
    (size, opening) => Math.min(size, opening.longEdge, opening.shortEdge),
    Number.POSITIVE_INFINITY
  );
  const targetStep = clamp(smallestOpening / 42, 0.045, 0.24);
  const width = clamp(Math.max(userWidth, Math.ceil((Math.PI * 2 * radius) / targetStep)), 64, 1536);
  return { width, height: clamp(Math.ceil(width / 2), 32, 768) };
}

function snapSphereOpeningToGrid(opening, radius = sphereRadius(), openings = state.room.openings) {
  const segments = sphereShellSegments(radius, openings);
  const lonStep = (Math.PI * 2) / segments.width;
  const latStep = Math.PI / segments.height;
  const edgeStep = Math.max(0.025, (Math.PI * 2 * radius) / segments.width);
  return {
    ...opening,
    lon: snapStep(opening.lon, lonStep),
    lat: clamp(snapStep(opening.lat, latStep), -1.12, 1.12),
    longEdge: clamp(snapStep(Number(opening.longEdge) || 1, edgeStep), edgeStep, 8),
    shortEdge: clamp(snapStep(Number(opening.shortEdge) || 1, edgeStep), edgeStep, 6),
  };
}

function sphereOpeningAngularOffsets(direction, opening, radius) {
  const angles = directionToAngles(direction);
  const lonScale = Math.max(0.22, Math.cos(opening.lat)) * radius;
  return {
    x: normalizeRadians(angles.lon - opening.lon) * lonScale,
    y: (angles.lat - opening.lat) * radius,
  };
}

function pointInsideSphereOpening(localPoint, opening, radius) {
  const radial = localPoint.clone().normalize();
  const direction = anglesToDirection(opening.lon, opening.lat);
  const facing = radial.dot(direction);
  if (facing <= 0.12) {
    return false;
  }
  const { x: offsetX, y: offsetY } = sphereOpeningAngularOffsets(radial, opening, radius);
  return Math.abs(offsetX) <= opening.longEdge / 2 && Math.abs(offsetY) <= opening.shortEdge / 2;
}

function createSphereShellGeometry(radius, openings = state.room.openings, openingProjectionRadius = sphereRadius()) {
  const segments = sphereShellSegments(openingProjectionRadius, openings);
  const segmentWidth = segments.width;
  const segmentHeight = segments.height;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const activeOpenings = openings
    .filter((opening) => opening.longEdge > 0 && opening.shortEdge > 0)
    .map((opening) => snapSphereOpeningToGrid(opening, openingProjectionRadius, openings));

  for (let y = 0; y <= segmentHeight; y += 1) {
    const v = y / segmentHeight;
    const lat = Math.PI / 2 - v * Math.PI;
    const cosLat = Math.cos(lat);
    const sinLat = Math.sin(lat);

    for (let x = 0; x <= segmentWidth; x += 1) {
      const u = x / segmentWidth;
      const lon = u * Math.PI * 2;
      const direction = new THREE.Vector3(
        Math.cos(lon) * cosLat,
        sinLat,
        Math.sin(lon) * cosLat
      );
      positions.push(direction.x * radius, direction.y * radius, direction.z * radius);
      normals.push(direction.x, direction.y, direction.z);
      uvs.push(u, 1 - v);
    }
  }

  for (let y = 0; y < segmentHeight; y += 1) {
    for (let x = 0; x < segmentWidth; x += 1) {
      const a = y * (segmentWidth + 1) + x;
      const b = a + 1;
      const c = a + segmentWidth + 1;
      const d = c + 1;
      const topLat = Math.PI / 2 - (y / segmentHeight) * Math.PI;
      const bottomLat = Math.PI / 2 - ((y + 1) / segmentHeight) * Math.PI;
      const centerLat = (topLat + bottomLat) / 2;
      const centerLon = ((x + 0.5) / segmentWidth) * Math.PI * 2;
      const centerDirection = anglesToDirection(centerLon, centerLat);
      const cut = activeOpenings.some((opening) =>
        pointInsideSphereOpening(centerDirection, opening, openingProjectionRadius)
      );
      if (cut) {
        continue;
      }
      if (y !== 0) {
        indices.push(a, c, b);
      }
      if (y !== segmentHeight - 1) {
        indices.push(b, c, d);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeBoundingSphere();
  return geometry;
}

function getSpherePointerDirection(event) {
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return null;
  }

  const pointer = new THREE.Vector2(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    -(((event.clientY - rect.top) / rect.height) * 2 - 1)
  );
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const hit = new THREE.Vector3();
  const sphere = new THREE.Sphere(sphereCenter(), sphereRadius());
  const point = raycaster.ray.intersectSphere(sphere, hit);
  if (!point) {
    return null;
  }
  return point.clone().sub(sphere.center).normalize();
}

function rebuildEnvironmentDome() {
  clearGroup(environmentGroup);
}

function applySceneBackground() {
  scene.background = null;
  renderer.setClearColor(0x000000, 0);
  if (!backgroundCanvas || !backgroundContext) {
    return;
  }
  const rect = viewerCanvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.floor(rect.width * dpr));
  const height = Math.max(1, Math.floor(rect.height * dpr));
  if (backgroundCanvas.width !== width || backgroundCanvas.height !== height) {
    backgroundCanvas.width = width;
    backgroundCanvas.height = height;
  }
  drawPreviewBackground(backgroundContext, width, height);
}

function applyEnvironmentReflection() {
  if (state.environment.texture && !state.environment.reflectionTexture) {
    updateEnvironmentReflectionTexture();
  }
  scene.environment = state.environment.reflectionTexture || state.environment.texture;
  if (scene.environmentRotation) {
    scene.environmentRotation.set(0, degToRad(state.environment.rotation), 0);
  }
  applySceneBackground();
}

function updateEnvironmentReflectionTexture() {
  if (state.environment.reflectionTarget) {
    state.environment.reflectionTarget.dispose();
    state.environment.reflectionTarget = null;
  } else if (state.environment.reflectionTexture) {
    state.environment.reflectionTexture.dispose();
  }
  state.environment.reflectionTexture = null;
  if (!state.environment.texture) {
    return;
  }
  const renderTarget = pmremGenerator.fromEquirectangular(state.environment.texture);
  state.environment.reflectionTarget = renderTarget;
  state.environment.reflectionTexture = renderTarget.texture;
}

function surfaceInwardNormal(surface) {
  if (surface === "front") {
    return new THREE.Vector3(0, 0, -1);
  }
  if (surface === "back") {
    return new THREE.Vector3(0, 0, 1);
  }
  if (surface === "left") {
    return new THREE.Vector3(1, 0, 0);
  }
  if (surface === "ceiling") {
    return new THREE.Vector3(0, -1, 0);
  }
  return new THREE.Vector3(-1, 0, 0);
}

function createSphereOpeningGeometry(opening, radius, center) {
  const { x: segmentsX, y: segmentsY } = sphereOpeningSegments(opening);
  const positions = [];
  const uvs = [];
  const indices = [];
  const normalOffset = opening.kind === "wall" ? 0.035 : 0.05;

  for (let y = 0; y <= segmentsY; y += 1) {
    const v = y / segmentsY;
    const offsetY = (v - 0.5) * opening.shortEdge;

    for (let x = 0; x <= segmentsX; x += 1) {
      const u = x / segmentsX;
      const offsetX = (u - 0.5) * opening.longEdge;
      const curvedDirection = sphereOpeningDirection(opening, offsetX, offsetY);
      const point = center
        .clone()
        .addScaledVector(curvedDirection, radius + normalOffset);

      positions.push(point.x, point.y, point.z);
      uvs.push(u, v);
    }
  }

  for (let y = 0; y < segmentsY; y += 1) {
    for (let x = 0; x < segmentsX; x += 1) {
      const a = y * (segmentsX + 1) + x;
      const b = a + 1;
      const c = a + segmentsX + 1;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function sphereOpeningDirection(opening, offsetX, offsetY) {
  const radius = sphereRadius();
  const lonScale = Math.max(0.22, Math.cos(opening.lat)) * radius;
  const lon = opening.lon + offsetX / lonScale;
  const lat = clamp(opening.lat + offsetY / radius, -Math.PI / 2 + 0.015, Math.PI / 2 - 0.015);
  return anglesToDirection(lon, lat);
}

function sphereOpeningPoint(opening, radius, center, offsetX, offsetY) {
  const normalOffset = opening.kind === "wall" ? 0.04 : 0.055;
  const curvedDirection = sphereOpeningDirection(opening, offsetX, offsetY);
  return center.clone().addScaledVector(curvedDirection, radius + normalOffset);
}

function createSphereOpeningOutlineGeometry(opening, radius, center) {
  const { x: segmentsX, y: segmentsY } = sphereOpeningSegments(opening);
  const halfLong = opening.longEdge / 2;
  const halfShort = opening.shortEdge / 2;
  const points = [];

  for (let i = 0; i <= segmentsX; i += 1) {
    points.push(sphereOpeningPoint(opening, radius, center, -halfLong + (i / segmentsX) * opening.longEdge, -halfShort));
  }
  for (let i = 1; i <= segmentsY; i += 1) {
    points.push(sphereOpeningPoint(opening, radius, center, halfLong, -halfShort + (i / segmentsY) * opening.shortEdge));
  }
  for (let i = 1; i <= segmentsX; i += 1) {
    points.push(sphereOpeningPoint(opening, radius, center, halfLong - (i / segmentsX) * opening.longEdge, halfShort));
  }
  for (let i = 1; i <= segmentsY; i += 1) {
    points.push(sphereOpeningPoint(opening, radius, center, -halfLong, halfShort - (i / segmentsY) * opening.shortEdge));
  }

  return new THREE.BufferGeometry().setFromPoints(points);
}

function createSphereOpeningRimGeometry(opening, innerRadius, outerRadius, center) {
  const { x: segmentsX, y: segmentsY } = sphereOpeningSegments(opening);
  const halfLong = opening.longEdge / 2;
  const halfShort = opening.shortEdge / 2;
  const boundary = [];

  for (let i = 0; i <= segmentsX; i += 1) {
    boundary.push([-halfLong + (i / segmentsX) * opening.longEdge, -halfShort]);
  }
  for (let i = 1; i <= segmentsY; i += 1) {
    boundary.push([halfLong, -halfShort + (i / segmentsY) * opening.shortEdge]);
  }
  for (let i = 1; i <= segmentsX; i += 1) {
    boundary.push([halfLong - (i / segmentsX) * opening.longEdge, halfShort]);
  }
  for (let i = 1; i <= segmentsY; i += 1) {
    boundary.push([-halfLong, halfShort - (i / segmentsY) * opening.shortEdge]);
  }

  const positions = [];
  const indices = [];
  boundary.forEach(([offsetX, offsetY]) => {
    const direction = sphereOpeningDirection(opening, offsetX, offsetY);
    const inner = center.clone().addScaledVector(direction, innerRadius);
    const outer = center.clone().addScaledVector(direction, outerRadius);
    positions.push(inner.x, inner.y, inner.z, outer.x, outer.y, outer.z);
  });

  for (let index = 0; index < boundary.length; index += 1) {
    const next = (index + 1) % boundary.length;
    const innerA = index * 2;
    const outerA = innerA + 1;
    const innerB = next * 2;
    const outerB = innerB + 1;
    indices.push(innerA, innerB, outerA, outerA, innerB, outerB);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function makeSphereOpening(opening, draft = false) {
  const radius = sphereRadius();
  const center = sphereCenter();
  const selected = !draft && opening.id === state.room.selectedOpeningId;
  const glassBlur = clamp(Number(state.room.glassBlur) || 0, 0, 1);
  const renderOpening = snapSphereOpeningToGrid(opening);
  const geometry = createSphereOpeningGeometry(renderOpening, radius, center);
  const material =
    opening.kind === "wall"
      ? new THREE.MeshStandardMaterial({
          color: draft ? 0x111111 : state.display.wireframe ? 0xffffff : selected ? 0xfafafa : 0xe6e6e6,
          opacity: draft ? 0.22 : state.display.wireframe ? 0.16 : 1,
          roughness: 0.86,
          metalness: 0.02,
          side: THREE.DoubleSide,
          depthWrite: !(draft || state.display.wireframe),
          transparent: draft || state.display.wireframe,
          wireframe: false,
        })
      : new THREE.MeshPhysicalMaterial({
          color: draft ? 0x111111 : state.display.wireframe ? 0xffffff : 0xdff7ff,
          attenuationColor: 0xe9fbff,
          attenuationDistance: 2.4,
          envMap: state.environment.reflectionTexture || state.environment.texture || null,
          envMapIntensity: lerp(1.55, 0.78, glassBlur),
          ior: 1.42,
          metalness: 0,
          opacity: draft ? 0.2 : state.display.wireframe ? 0.22 : selected ? 0.58 : 0.42,
          roughness: state.display.wireframe ? 0 : lerp(0.03, 0.82, glassBlur),
          side: THREE.DoubleSide,
          thickness: Math.max(0.02, state.room.sphereThickness || 0.05),
          depthWrite: false,
          transparent: true,
          transmission: lerp(0.78, 0.2, glassBlur),
          wireframe: false,
        });
  material.shadowSide = THREE.DoubleSide;
  if (draft) {
    material.depthTest = false;
    material.depthWrite = false;
  }
  const mesh = new THREE.Mesh(geometry, material);
  mesh.renderOrder = draft ? 12 : 0;
  mesh.castShadow = opening.kind === "wall";
  mesh.receiveShadow = true;
  mesh.userData.openingId = opening.id || null;

  const group = new THREE.Group();
  if (!draft && state.room.sphereThickness > 0) {
    const rimMaterial = makeMaterial(opening.kind === "wall" ? 0xe6e6e6 : 0xf1f1f1, 0.86);
    const rim = new THREE.Mesh(
      createSphereOpeningRimGeometry(renderOpening, radius, radius + state.room.sphereThickness, center),
      rimMaterial
    );
    rim.castShadow = opening.kind === "wall" || state.room.sphereMaterial === "wall";
    rim.receiveShadow = true;
    rim.userData.openingId = opening.id || null;
    group.add(rim);
  }
  group.add(mesh);
  if (showOutlineLines() || draft) {
    const edgeMaterial = makeLineMaterial(draft || selected ? 0.9 : 0.52);
    if (draft) {
      edgeMaterial.depthTest = false;
      edgeMaterial.depthWrite = false;
    }
    const edge = new THREE.LineLoop(
      createSphereOpeningOutlineGeometry(renderOpening, radius, center),
      edgeMaterial
    );
    edge.renderOrder = draft ? 13 : 1;
    edge.userData.openingId = opening.id || null;
    group.add(edge);
  }
  group.userData.openingId = opening.id || null;
  return group;
}

function addSphereOpenings() {
  if (state.room.shape !== "sphere") {
    return;
  }
  state.room.openings.forEach((opening) => {
    opening.kind = openingKind();
    roomGroup.add(makeSphereOpening(opening));
  });
  if (state.room.draftOpening) {
    roomGroup.add(makeSphereOpening(state.room.draftOpening, true));
  }
}

function boxWallSurfacePosition(opening) {
  const floorShellSize = clamp(Number.isFinite(Number(state.room.boxShell)) ? Number(state.room.boxShell) : 0.25, 0, 1.2);
  const wallBottomY = state.room.floorClosed ? -floorShellSize : 0;
  const minY = wallBottomY + opening.height / 2 + 0.08;
  const maxY = wallBottomY + state.room.height - opening.height / 2 - 0.08;
  const y = clamp(opening.y, minY, Math.max(minY, maxY));
  const isDepthWall = opening.surface === "left" || opening.surface === "right";
  const surfaceLayout = boxWallSurfaceLayouts()[opening.surface];

  if (opening.surface === "ceiling") {
    const floorVisualThickness = Math.max(0.01, floorShellSize);
    const ceilingLayout = activeBoxCeilingLayout();
    const x = clamp(
      opening.x,
      ceilingLayout.centerX - ceilingLayout.width / 2 + opening.width / 2,
      ceilingLayout.centerX + ceilingLayout.width / 2 - opening.width / 2
    );
    const z = clamp(
      opening.y,
      ceilingLayout.centerZ - ceilingLayout.depth / 2 + opening.height / 2,
      ceilingLayout.centerZ + ceilingLayout.depth / 2 - opening.height / 2
    );
    const ceilingY = wallBottomY + state.room.height + (floorShellSize <= 0 ? 0 : floorVisualThickness / 2) + 0.012;
    return {
      position: new THREE.Vector3(x, ceilingY, z),
      rotation: new THREE.Euler(-Math.PI / 2, 0, 0),
    };
  }

  if (isDepthWall) {
    const x =
      (surfaceLayout?.x ?? (opening.surface === "left" ? -state.room.width / 2 : state.room.width / 2)) +
      (opening.surface === "left" ? -0.012 : 0.012);
    const span = surfaceLayout?.span ?? state.room.depth;
    const centerU = surfaceLayout?.centerU ?? 0;
    const z = clamp(
      opening.x,
      centerU - span / 2 + opening.width / 2,
      centerU + span / 2 - opening.width / 2
    );
    return {
      position: new THREE.Vector3(x, y, z),
      rotation: new THREE.Euler(0, opening.surface === "left" ? Math.PI / 2 : -Math.PI / 2, 0),
    };
  }

  const z =
    (surfaceLayout?.z ?? (opening.surface === "back" ? -state.room.depth / 2 : state.room.depth / 2)) +
    (opening.surface === "back" ? -0.012 : 0.012);
  const span = surfaceLayout?.span ?? state.room.width;
  const centerU = surfaceLayout?.centerU ?? 0;
  const x = clamp(
    opening.x,
    centerU - span / 2 + opening.width / 2,
    centerU + span / 2 - opening.width / 2
  );
  return {
    position: new THREE.Vector3(x, y, z),
    rotation: new THREE.Euler(0, opening.surface === "back" ? 0 : Math.PI, 0),
  };
}

function boxWallThickness() {
  return Math.max(0.01, Number(state.room.wallShell) || 0);
}

function makeGlassMaterial() {
  const blur = clamp(Number(state.room.glassBlur) || 0, 0, 1);
  return new THREE.MeshPhysicalMaterial({
    color: 0xdff7ff,
    envMap: state.environment.reflectionTexture || state.environment.texture || null,
    envMapIntensity: lerp(1.45, 0.82, blur),
    ior: 1.45,
    metalness: 0,
    opacity: state.display.wireframe ? 0.24 : lerp(0.26, 0.58, blur),
    roughness: state.display.wireframe ? 0.28 : lerp(0.03, 0.78, blur),
    side: THREE.DoubleSide,
    thickness: Math.max(0.02, boxWallThickness() * 0.35),
    transparent: true,
    transmission: state.display.wireframe ? 0 : lerp(0.72, 0.18, blur),
  });
}

function openingsForSurface(surface, span, height, centerY, centerU = 0) {
  return state.room.boxOpenings
    .filter((opening) => opening.surface === surface)
    .map((opening) => {
      const width = clamp(Number(opening.width) || 1.6, 0.2, Math.max(0.2, span - 0.1));
      const openingHeight = clamp(Number(opening.height) || 1.1, 0.2, Math.max(0.2, height - 0.1));
      const localX = opening.x - centerU;
      const localY = opening.y - centerY;
      return {
        ...opening,
        width,
        height: openingHeight,
        x: clamp(localX, -span / 2 + width / 2, span / 2 - width / 2),
        y: clamp(localY, -height / 2 + openingHeight / 2, height / 2 - openingHeight / 2),
      };
    });
}

function addActiveWallDotGrid(group, spec, wallPosition, sizeU, sizeY) {
  const isDepthWall = spec.axis === "z";
  const isCeiling = spec.axis === "y";
  const spacing = 0.095;
  const inset = spacing * 0.45;
  const normal = surfaceInwardNormal(spec.surface);
  const faceCenter = wallPosition.clone().addScaledVector(normal, spec.thickness / 2 + 0.024);
  const positions = [];
  const minU = -sizeU / 2 + inset;
  const maxU = sizeU / 2 - inset;
  const minV = -sizeY / 2 + inset;
  const maxV = sizeY / 2 - inset;

  for (let u = minU; u <= maxU + 0.0001; u += spacing) {
    for (let v = minV; v <= maxV + 0.0001; v += spacing) {
      const point = faceCenter.clone();
      if (isCeiling) {
        point.x += u;
        point.z += v;
      } else if (isDepthWall) {
        point.z += u;
        point.y += v;
      } else {
        point.x += u;
        point.y += v;
      }
      positions.push(point.x, point.y, point.z);
    }
  }

  if (!positions.length) {
    return;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: 0x6f6f6f,
    depthWrite: false,
    opacity: state.display.wireframe ? 0.54 : 0.42,
    size: state.display.wireframe ? 0.034 : 0.03,
    sizeAttenuation: true,
    transparent: true,
  });
  const dots = new THREE.Points(geometry, material);
  dots.raycast = () => {};
  tagSliceRole(dots, "wall");
  group.add(dots);
}

function addWallPiece(group, spec, centerU, centerY, sizeU, sizeY) {
  if (sizeU <= 0.01 || sizeY <= 0.01) {
    return;
  }
  const isDepthWall = spec.axis === "z";
  const isCeiling = spec.axis === "y";
  const geometry = isCeiling
    ? new THREE.BoxGeometry(sizeU, spec.thickness, sizeY)
    : isDepthWall
      ? new THREE.BoxGeometry(spec.thickness, sizeY, sizeU)
      : new THREE.BoxGeometry(sizeU, sizeY, spec.thickness);
  const active = state.room.selectedSurface === spec.surface || state.room.hoverSurface === spec.surface;
  const material = makeMaterial(active ? 0xe7e7e7 : spec.color, 0.86);
  if (active && state.display.wireframe) {
    material.color.set(0xe3e3e3);
    material.opacity = 0.16;
  }
  const wall = new THREE.Mesh(geometry, material);
  wall.position.copy(spec.position);
  if (isCeiling) {
    wall.position.x += centerU;
    wall.position.z += centerY;
  } else if (isDepthWall) {
    wall.position.z += centerU;
    wall.position.y += centerY;
  } else {
    wall.position.x += centerU;
    wall.position.y += centerY;
  }
  wall.castShadow = true;
  wall.receiveShadow = true;
  wall.userData.roomSurface = spec.surface;
  tagSliceRole(wall, "wall");
  group.add(wall);

  if (active) {
    addActiveWallDotGrid(group, spec, wall.position, sizeU, sizeY);
  }

  if (!showWindowCutLines()) {
    return;
  }
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), makeLineMaterial(active ? 1 : 0.9));
  edges.position.copy(wall.position);
  tagSliceRole(edges, "wall");
  group.add(edges);
}

function addWindowShadowFrame(group, spec, opening) {
  const isDepthWall = spec.axis === "z";
  const isCeiling = spec.axis === "y";
  const frameFace = clamp(Math.min(opening.width, opening.height) * 0.035, 0.035, 0.1);
  const frameDepth = Math.max(0.035, spec.thickness * 0.72);
  const material = makeMaterial(0xf2f2f2, 0.74);
  const pieces = isCeiling
    ? [
        {
          size: new THREE.Vector3(frameFace, frameDepth, opening.height + frameFace * 2),
          position: new THREE.Vector3(spec.position.x + opening.x - opening.width / 2 - frameFace / 2, spec.position.y, spec.position.z + opening.y),
        },
        {
          size: new THREE.Vector3(frameFace, frameDepth, opening.height + frameFace * 2),
          position: new THREE.Vector3(spec.position.x + opening.x + opening.width / 2 + frameFace / 2, spec.position.y, spec.position.z + opening.y),
        },
        {
          size: new THREE.Vector3(opening.width + frameFace * 2, frameDepth, frameFace),
          position: new THREE.Vector3(spec.position.x + opening.x, spec.position.y, spec.position.z + opening.y - opening.height / 2 - frameFace / 2),
        },
        {
          size: new THREE.Vector3(opening.width + frameFace * 2, frameDepth, frameFace),
          position: new THREE.Vector3(spec.position.x + opening.x, spec.position.y, spec.position.z + opening.y + opening.height / 2 + frameFace / 2),
        },
      ]
    : isDepthWall
    ? [
        {
          size: new THREE.Vector3(frameDepth, opening.height + frameFace * 2, frameFace),
          position: new THREE.Vector3(spec.position.x, spec.position.y + opening.y, spec.position.z + opening.x - opening.width / 2 - frameFace / 2),
        },
        {
          size: new THREE.Vector3(frameDepth, opening.height + frameFace * 2, frameFace),
          position: new THREE.Vector3(spec.position.x, spec.position.y + opening.y, spec.position.z + opening.x + opening.width / 2 + frameFace / 2),
        },
        {
          size: new THREE.Vector3(frameDepth, frameFace, opening.width + frameFace * 2),
          position: new THREE.Vector3(spec.position.x, spec.position.y + opening.y - opening.height / 2 - frameFace / 2, spec.position.z + opening.x),
        },
        {
          size: new THREE.Vector3(frameDepth, frameFace, opening.width + frameFace * 2),
          position: new THREE.Vector3(spec.position.x, spec.position.y + opening.y + opening.height / 2 + frameFace / 2, spec.position.z + opening.x),
        },
      ]
    : [
        {
          size: new THREE.Vector3(frameFace, opening.height + frameFace * 2, frameDepth),
          position: new THREE.Vector3(spec.position.x + opening.x - opening.width / 2 - frameFace / 2, spec.position.y + opening.y, spec.position.z),
        },
        {
          size: new THREE.Vector3(frameFace, opening.height + frameFace * 2, frameDepth),
          position: new THREE.Vector3(spec.position.x + opening.x + opening.width / 2 + frameFace / 2, spec.position.y + opening.y, spec.position.z),
        },
        {
          size: new THREE.Vector3(opening.width + frameFace * 2, frameFace, frameDepth),
          position: new THREE.Vector3(spec.position.x + opening.x, spec.position.y + opening.y - opening.height / 2 - frameFace / 2, spec.position.z),
        },
        {
          size: new THREE.Vector3(opening.width + frameFace * 2, frameFace, frameDepth),
          position: new THREE.Vector3(spec.position.x + opening.x, spec.position.y + opening.y + opening.height / 2 + frameFace / 2, spec.position.z),
        },
      ];

  pieces.forEach((piece) => {
    const frameMesh = new THREE.Mesh(new THREE.BoxGeometry(piece.size.x, piece.size.y, piece.size.z), material.clone());
    frameMesh.position.copy(piece.position);
    frameMesh.castShadow = true;
    frameMesh.receiveShadow = true;
    frameMesh.userData.boxOpeningId = opening.id || null;
    tagSliceRole(frameMesh, "window");
    group.add(frameMesh);

    if (showOutlineLines()) {
      const frameEdge = new THREE.LineSegments(
        new THREE.EdgesGeometry(frameMesh.geometry),
        makeLineMaterial(opening.id === state.room.selectedBoxOpeningId ? 1 : 0.66)
      );
      frameEdge.position.copy(frameMesh.position);
      frameEdge.userData.boxOpeningId = opening.id || null;
      tagSliceRole(frameEdge, "window");
      group.add(frameEdge);
    }
  });
}

function addWallGlass(group, spec, opening) {
  const isDepthWall = spec.axis === "z";
  const isCeiling = spec.axis === "y";
  addWindowShadowFrame(group, spec, opening);
  const geometry = new THREE.PlaneGeometry(opening.width, opening.height);
  const glass = new THREE.Mesh(geometry, makeGlassMaterial());
  glass.position.copy(spec.position);
  if (isCeiling) {
    glass.position.x += opening.x;
    glass.position.z += opening.y;
    glass.position.y += spec.thickness / 2 + 0.012;
    glass.rotation.x = -Math.PI / 2;
  } else if (isDepthWall) {
    glass.position.z += opening.x;
    glass.rotation.y = spec.surface === "left" ? Math.PI / 2 : -Math.PI / 2;
    glass.position.y += opening.y;
  } else {
    glass.position.x += opening.x;
    glass.rotation.y = spec.surface === "back" ? 0 : Math.PI;
    glass.position.y += opening.y;
  }
  glass.castShadow = false;
  glass.receiveShadow = true;
  glass.userData.boxOpeningId = opening.id || null;
  tagSliceRole(glass, "window");
  group.add(glass);

  if (!showOutlineLines()) {
    return;
  }
  const frame = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry),
    makeLineMaterial(opening.id === state.room.selectedBoxOpeningId ? 1 : 0.72)
  );
  frame.position.copy(glass.position);
  frame.rotation.copy(glass.rotation);
  frame.userData.boxOpeningId = opening.id || null;
  tagSliceRole(frame, "window");
  group.add(frame);
}

function addWallOutline(group, spec) {
  if (!showOutlineLines()) {
    return;
  }
  const isDepthWall = spec.axis === "z";
  const isCeiling = spec.axis === "y";
  const geometry = isCeiling
    ? new THREE.BoxGeometry(spec.span, spec.thickness, spec.height)
    : isDepthWall
      ? new THREE.BoxGeometry(spec.thickness, spec.height, spec.span)
      : new THREE.BoxGeometry(spec.span, spec.height, spec.thickness);
  const active = state.room.selectedSurface === spec.surface || state.room.hoverSurface === spec.surface;
  const outline = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), makeLineMaterial(active ? 1 : 0.86));
  outline.position.copy(spec.position);
  outline.userData.roomSurface = spec.surface;
  tagSliceRole(outline, "wall");
  group.add(outline);
}

function addWallWithOpenings(group, spec) {
  const minU = -spec.span / 2;
  const maxU = spec.span / 2;
  const minY = -spec.height / 2;
  const maxY = spec.height / 2;
  const openings = openingsForSurface(
    spec.surface,
    spec.span,
    spec.height,
    spec.axis === "y" ? spec.position.z : spec.position.y,
    spec.axis === "z" ? spec.position.z : spec.position.x
  );
  const uCuts = [minU, maxU];
  const yCuts = [minY, maxY];

  openings.forEach((opening) => {
    uCuts.push(opening.x - opening.width / 2, opening.x + opening.width / 2);
    yCuts.push(opening.y - opening.height / 2, opening.y + opening.height / 2);
  });

  const sortedU = [...new Set(uCuts.map((value) => Number(value.toFixed(4))))].sort((left, right) => left - right);
  const sortedY = [...new Set(yCuts.map((value) => Number(value.toFixed(4))))].sort((left, right) => left - right);

  for (let uIndex = 0; uIndex < sortedU.length - 1; uIndex += 1) {
    for (let yIndex = 0; yIndex < sortedY.length - 1; yIndex += 1) {
      const left = sortedU[uIndex];
      const right = sortedU[uIndex + 1];
      const bottom = sortedY[yIndex];
      const top = sortedY[yIndex + 1];
      const centerU = (left + right) / 2;
      const centerY = (bottom + top) / 2;
      const blocked = openings.some(
        (opening) =>
          centerU > opening.x - opening.width / 2 &&
          centerU < opening.x + opening.width / 2 &&
          centerY > opening.y - opening.height / 2 &&
          centerY < opening.y + opening.height / 2
      );
      if (!blocked) {
        addWallPiece(group, spec, centerU, centerY, right - left, top - bottom);
      }
    }
  }

  addWallOutline(group, spec);
  openings.forEach((opening) => addWallGlass(group, spec, opening));
}

function addMissingWallAddZone(group, spec) {
  if (spec.surface === "ceiling") {
    return;
  }
  const isDepthWall = spec.axis === "z";
  const active = state.room.selectedMissingSurface === spec.surface || state.room.hoverMissingSurface === spec.surface;
  const zoneMaterial = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    depthWrite: false,
    opacity: 0.001,
    transparent: true,
  });
  const zoneGeometry = isDepthWall
    ? new THREE.BoxGeometry(Math.max(0.26, spec.thickness * 1.8), 0.34, spec.span)
    : new THREE.BoxGeometry(spec.span, 0.34, Math.max(0.26, spec.thickness * 1.8));
  const zone = new THREE.Mesh(zoneGeometry, zoneMaterial);
  zone.position.copy(spec.position);
  zone.position.y = spec.position.y - spec.height / 2 + 0.17;
  zone.userData.missingWallSurface = spec.surface;
  group.add(zone);

  if (!showOutlineLines()) {
    return;
  }
  const y = spec.position.y - spec.height / 2 + 0.035;
  const points = isDepthWall
    ? [
        new THREE.Vector3(spec.position.x, y, spec.position.z - spec.span / 2),
        new THREE.Vector3(spec.position.x, y, spec.position.z + spec.span / 2),
      ]
    : [
        new THREE.Vector3(spec.position.x - spec.span / 2, y, spec.position.z),
        new THREE.Vector3(spec.position.x + spec.span / 2, y, spec.position.z),
      ];
  const edge = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), makeLineMaterial(active ? 0.86 : 0.28));
  edge.userData.missingWallSurface = spec.surface;
  tagSliceRole(edge, "floor");
  group.add(edge);
}

function makeSphereGuide(radius, opacity = 0.82) {
  const guide = new THREE.Group();
  const material = makeLineMaterial(opacity);
  const segments = 144;
  const addLine = (points) => {
    guide.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points), material.clone()));
  };

  for (let lat = -75; lat <= 75; lat += 15) {
    const latRad = degToRad(lat);
    const ringRadius = Math.cos(latRad) * radius;
    const y = Math.sin(latRad) * radius;
    const points = [];
    for (let i = 0; i < segments; i += 1) {
      const angle = (i / segments) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(angle) * ringRadius, y, Math.sin(angle) * ringRadius));
    }
    addLine(points);
  }

  for (let lon = 0; lon < 180; lon += 15) {
    const lonRad = degToRad(lon);
    const points = [];
    for (let i = 0; i < segments; i += 1) {
      const angle = (i / segments) * Math.PI * 2;
      const horizontal = Math.cos(angle) * radius;
      points.push(
        new THREE.Vector3(
          Math.cos(lonRad) * horizontal,
          Math.sin(angle) * radius,
          Math.sin(lonRad) * horizontal
        )
      );
    }
    addLine(points);
  }

  guide.position.copy(sphereCenter());
  return guide;
}

function makeSpherePreviewOutline(radius, opacity = 0.82) {
  const outline = new THREE.Group();
  const material = makeLineMaterial(opacity);
  const points = [];
  const segments = 192;

  for (let index = 0; index < segments; index += 1) {
    const angle = (index / segments) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0));
  }

  outline.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points), material));
  outline.position.copy(sphereCenter());
  outline.userData.previewSphereOutline = true;
  return outline;
}

function makeBoxWindowOpening(opening, draft = false) {
  const group = new THREE.Group();
  const { position, rotation } = boxWallSurfacePosition(opening);
  const selected = opening.id && opening.id === state.room.selectedBoxOpeningId;
  const geometry = new THREE.PlaneGeometry(opening.width, opening.height);
  const displayPosition = draft
    ? position.clone().addScaledVector(surfaceInwardNormal(opening.surface), 0.045)
    : position;

  if (draft) {
    const fillMaterial = new THREE.MeshBasicMaterial({
      color: 0x111111,
      depthTest: false,
      opacity: 0.16,
      side: THREE.DoubleSide,
      transparent: true,
    });
    const fill = new THREE.Mesh(geometry, fillMaterial);
    fill.position.copy(displayPosition);
    fill.rotation.copy(rotation);
    fill.userData.boxOpeningId = opening.id || null;
    group.add(fill);
  }

  if (showOutlineLines() || draft) {
    const frame = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      makeLineMaterial(draft || selected ? 1 : 0.82)
    );
    if (draft) {
      frame.material.depthTest = false;
    }
    frame.position.copy(displayPosition);
    frame.rotation.copy(rotation);
    frame.userData.boxOpeningId = opening.id || null;
    group.add(frame);
  }
  return group;
}

function addBoxWindowOpenings() {
  if (state.room.shape !== "box") {
    return;
  }
  state.room.boxOpenings.forEach((opening) => {
    if (opening.id === state.room.selectedBoxOpeningId) {
      roomGroup.add(makeBoxWindowOpening(opening));
    }
  });
  if (state.room.draftWindow) {
    roomGroup.add(makeBoxWindowOpening(state.room.draftWindow, true));
  }
}

function pointerToNdc(event) {
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return null;
  }
  return new THREE.Vector2(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    -(((event.clientY - rect.top) / rect.height) * 2 - 1)
  );
}

function getBoxWallHit(event) {
  if (state.room.shape !== "box") {
    return null;
  }
  const pointer = pointerToNdc(event);
  if (!pointer) {
    return null;
  }
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(roomGroup.children, true);
  const hit = hits.find((item) => item.object.userData.roomSurface);
  if (!hit) {
    return null;
  }
  return {
    surface: hit.object.userData.roomSurface,
    point: hit.point,
    distance: hit.distance,
  };
}

function getBoxMissingWallHit(event) {
  if (state.room.shape !== "box") {
    return null;
  }
  const pointer = pointerToNdc(event);
  if (!pointer) {
    return null;
  }
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(roomGroup.children, true);
  const hit = hits.find((item) => item.object.userData.missingWallSurface);
  if (!hit) {
    return null;
  }
  return {
    surface: hit.object.userData.missingWallSurface,
    point: hit.point,
    distance: hit.distance,
  };
}

function getBoxOpeningHit(event) {
  if (state.room.shape !== "box") {
    return null;
  }
  const pointer = pointerToNdc(event);
  if (!pointer) {
    return null;
  }
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(roomGroup.children, true);
  const hit = hits.find((item) => item.object.userData.boxOpeningId);
  if (!hit) {
    return null;
  }
  const id = hit.object.userData.boxOpeningId;
  return state.room.boxOpenings.find((opening) => opening.id === id) || null;
}

function getSliceCapOpeningHit(event) {
  const pointer = pointerToNdc(event);
  if (!pointer) {
    return null;
  }
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(roomGroup.children, true);
  const hit = hits.find((item) => item.object.userData.sliceCapOpeningId);
  if (!hit) {
    return null;
  }
  const id = hit.object.userData.sliceCapOpeningId;
  return state.slice.capOpenings?.find((opening) => opening.id === id) || null;
}

function getSliceCapHit(event) {
  if (!state.slice.enabled || state.slice.capMode === "none") {
    return null;
  }
  const pointer = pointerToNdc(event);
  if (!pointer) {
    return null;
  }
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(roomGroup.children, true);
  const hit = hits.find((item) => item.object.userData.sliceCapSurface);
  if (!hit) {
    return null;
  }
  return {
    point: hit.point,
    distance: hit.distance,
    mode: hit.object.userData.sliceCapMode || state.slice.capMode,
  };
}

function getChamferHit(event) {
  if (state.room.shape !== "box" || !state.room.chamferEnabled) {
    return null;
  }
  const pointer = pointerToNdc(event);
  if (!pointer) {
    return null;
  }
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(roomGroup.children, true);
  const hit = hits.find((item) => item.object.userData.chamferId);
  if (!hit) {
    return null;
  }
  return {
    id: hit.object.userData.chamferId,
    point: hit.point,
    distance: hit.distance,
  };
}

function getSphereOpeningHit(event) {
  if (state.room.shape !== "sphere") {
    return null;
  }
  const pointer = pointerToNdc(event);
  if (!pointer) {
    return null;
  }
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(roomGroup.children, true);
  const hit = hits.find((item) => item.object.userData.openingId);
  if (!hit) {
    return null;
  }
  return state.room.openings.find((opening) => opening.id === hit.object.userData.openingId) || null;
}

function makeWindowFromHit(hit, size = state.room.pendingWindow) {
  if (!hit || !size) {
    return null;
  }
  if (state.room.selectedSurface && hit.surface !== state.room.selectedSurface) {
    return null;
  }
  return {
    id: null,
    surface: hit.surface,
    width: clamp(Number(size.width) || 1.6, 0.2, 8),
    height: clamp(Number(size.height) || 1.1, 0.2, 6),
    x: hit.surface === "left" || hit.surface === "right" ? hit.point.z : hit.point.x,
    y: hit.surface === "ceiling" ? hit.point.z : hit.point.y,
  };
}

function makeSphereOpeningFromDirection(direction, size = state.room.pendingWindow) {
  if (!direction || !size) {
    return null;
  }
  const angles = directionToAngles(direction);
  return snapSphereOpeningToGrid({
    id: null,
    kind: openingKind(),
    longEdge: clamp(Number(size.width) || 1.6, 0.2, 8),
    shortEdge: clamp(Number(size.height) || 1.1, 0.2, 6),
    lon: angles.lon,
    lat: clamp(angles.lat, -1.12, 1.12),
  });
}

function mirroredBoxOpening(opening) {
  const surfacePairs = {
    front: "back",
    back: "front",
    left: "right",
    right: "left",
  };
  const surface = surfacePairs[opening.surface];
  if (!surface) {
    return null;
  }
  const mirrored = {
    ...opening,
    id: null,
    surface,
  };
  clampBoxOpeningToRoom(mirrored);
  return mirrored;
}

function addSymmetricBoxOpening(opening) {
  if (!state.symmetry.enabled) {
    return;
  }
  const mirrored = mirroredBoxOpening(opening);
  if (!mirrored) {
    return;
  }
  mirrored.id = state.room.nextBoxOpeningId;
  state.room.nextBoxOpeningId += 1;
  state.room.boxOpenings.push(mirrored);
}

function addSymmetricSphereOpening(opening) {
  if (!state.symmetry.enabled) {
    return;
  }
  const direction = anglesToDirection(opening.lon, opening.lat).multiplyScalar(-1);
  const angles = directionToAngles(direction);
  state.room.openings.push({
    ...opening,
    id: state.room.nextOpeningId,
    lon: angles.lon,
    lat: clamp(angles.lat, -1.12, 1.12),
  });
  state.room.nextOpeningId += 1;
}

function updateSelectedBoxOpeningSize() {
  if (state.room.selectedSliceCapOpeningId) {
    const opening = getSelectedSliceCapOpening();
    if (!opening) {
      return false;
    }
    opening.width = clamp(Number(controls.windowWidth.value) || opening.width, 0.2, 8);
    opening.height = clamp(Number(controls.windowHeight.value) || opening.height, 0.2, 6);
    opening.kind = sliceCapPatchKind();
    clampSliceCapOpening(opening);
    makeRoom();
    updateWindowEditorUi();
    state.needsRender = true;
    return true;
  }

  if (state.room.shape === "sphere") {
    const opening = getSelectedOpening();
    if (!opening) {
      return false;
    }
    opening.longEdge = clamp(Number(controls.windowWidth.value) || opening.longEdge, 0.2, 8);
    opening.shortEdge = clamp(Number(controls.windowHeight.value) || opening.shortEdge, 0.2, 6);
    opening.kind = openingKind();
    controls.openingLong.value = opening.longEdge;
    controls.openingShort.value = opening.shortEdge;
    makeRoom();
    updateWindowEditorUi();
    state.needsRender = true;
    return true;
  }

  const opening = state.room.boxOpenings.find((item) => item.id === state.room.selectedBoxOpeningId);
  if (!opening) {
    return false;
  }
  opening.width = clamp(Number(controls.windowWidth.value) || opening.width, 0.2, 8);
  opening.height = clamp(Number(controls.windowHeight.value) || opening.height, 0.2, 6);
  clampBoxOpeningToRoom(opening);
  makeRoom();
  updateWindowEditorUi();
  state.needsRender = true;
  return true;
}

function selectedWindowEditorTarget() {
  if (state.room.shape === "box" && state.room.selectedBoxOpeningId) {
    const opening = state.room.boxOpenings.find((item) => item.id === state.room.selectedBoxOpeningId);
    return opening ? { type: "box", opening } : null;
  }

  if (state.room.shape === "sphere" && state.room.selectedOpeningId) {
    const opening = getSelectedOpening();
    return opening ? { type: "sphere", opening } : null;
  }

  if (state.room.selectedSliceCapOpeningId) {
    const opening = getSelectedSliceCapOpening();
    return opening ? { type: "sliceCap", opening } : null;
  }

  return null;
}

function boxOpeningLimits(opening) {
  if (opening.surface === "ceiling") {
    const ceilingLayout = activeBoxCeilingLayout();
    return {
      minX: ceilingLayout.centerX - ceilingLayout.width / 2 + opening.width / 2,
      maxX: ceilingLayout.centerX + ceilingLayout.width / 2 - opening.width / 2,
      minY: ceilingLayout.centerZ - ceilingLayout.depth / 2 + opening.height / 2,
      maxY: ceilingLayout.centerZ + ceilingLayout.depth / 2 - opening.height / 2,
    };
  }
  const isDepthWall = opening.surface === "left" || opening.surface === "right";
  const surfaceLayout = boxWallSurfaceLayouts()[opening.surface];
  const span = surfaceLayout?.span ?? (isDepthWall ? state.room.depth : state.room.width);
  const centerU = surfaceLayout?.centerU ?? 0;
  const minX = centerU - span / 2 + opening.width / 2;
  const maxX = centerU + span / 2 - opening.width / 2;
  const floorShellSize = clamp(Number.isFinite(Number(state.room.boxShell)) ? Number(state.room.boxShell) : 0.25, 0, 1.2);
  const wallBottomY = state.room.floorClosed ? -floorShellSize : 0;
  const minY = wallBottomY + opening.height / 2 + 0.08;
  const maxY = wallBottomY + state.room.height - opening.height / 2 - 0.08;
  return {
    minX: Math.min(minX, maxX),
    maxX: Math.max(minX, maxX),
    minY: Math.min(minY, maxY),
    maxY: Math.max(minY, maxY),
  };
}

function clampBoxOpeningToRoom(opening) {
  const limits = boxOpeningLimits(opening);
  opening.x = clamp(opening.x, limits.minX, limits.maxX);
  opening.y = clamp(opening.y, limits.minY, limits.maxY);
}

function updateWindowEditorUi() {
  if (!controls.windowEditControls) {
    return;
  }
  const target = selectedWindowEditorTarget();
  controls.windowEditControls.hidden = !target;
  updateWallSurfaceUi();
  if (!target) {
    return;
  }

  if (target.type === "box") {
    const limits = boxOpeningLimits(target.opening);
    controls.windowOffsetX.min = String(limits.minX);
    controls.windowOffsetX.max = String(limits.maxX);
    controls.windowOffsetX.step = "0.05";
    controls.windowOffsetY.min = String(limits.minY);
    controls.windowOffsetY.max = String(limits.maxY);
    controls.windowOffsetY.step = "0.05";
    controls.windowOffsetX.value = target.opening.x;
    controls.windowOffsetY.value = target.opening.y;
    controls.windowOffsetXOut.value = formatValue(target.opening.x, 2);
    controls.windowOffsetYOut.value = formatValue(target.opening.y, 2);
    controls.removeWindow.textContent = "remove window";
    return;
  }

  if (target.type === "sliceCap") {
    const capData = currentSliceCapPoints();
    const frame = sliceCapFrame(capData.points, capData.normal);
    if (!frame) {
      return;
    }
    clampSliceCapOpening(target.opening, frame);
    controls.windowOffsetX.min = String(frame.bounds.minX + target.opening.width / 2);
    controls.windowOffsetX.max = String(frame.bounds.maxX - target.opening.width / 2);
    controls.windowOffsetX.step = "0.05";
    controls.windowOffsetY.min = String(frame.bounds.minY + target.opening.height / 2);
    controls.windowOffsetY.max = String(frame.bounds.maxY - target.opening.height / 2);
    controls.windowOffsetY.step = "0.05";
    controls.windowOffsetX.value = target.opening.x;
    controls.windowOffsetY.value = target.opening.y;
    controls.windowOffsetXOut.value = formatValue(target.opening.x, 2);
    controls.windowOffsetYOut.value = formatValue(target.opening.y, 2);
    controls.removeWindow.textContent = target.opening.kind === "wall" ? "remove patch" : "remove window";
    return;
  }

  const lon = normalizeSignedAngle(radToDeg(target.opening.lon));
  const lat = clamp(radToDeg(target.opening.lat), -64, 64);
  controls.windowOffsetX.min = "-180";
  controls.windowOffsetX.max = "180";
  controls.windowOffsetX.step = "1";
  controls.windowOffsetY.min = "-64";
  controls.windowOffsetY.max = "64";
  controls.windowOffsetY.step = "1";
  controls.windowOffsetX.value = lon;
  controls.windowOffsetY.value = lat;
  controls.windowOffsetXOut.value = String(Math.round(lon));
  controls.windowOffsetYOut.value = String(Math.round(lat));
  controls.removeWindow.textContent = target.opening.kind === "wall" ? "remove patch" : "remove window";
}

function setWallPopoverMode(mode = "window") {
  const chamferMode = mode === "chamfer";
  controls.lookSurface.hidden = chamferMode;
  controls.windowWidth.closest("label").hidden = chamferMode;
  controls.windowHeight.closest("label").hidden = chamferMode;
  controls.placeWindow.hidden = chamferMode;
  controls.removeWall.hidden = chamferMode || controls.removeWall.hidden;
  controls.windowEditControls.hidden = chamferMode || controls.windowEditControls.hidden;
  controls.wallSurfaceControls.hidden = chamferMode || controls.wallSurfaceControls.hidden;
  if (controls.chamferEditControls) {
    controls.chamferEditControls.hidden = !chamferMode;
  }
}

function updateWallSurfaceUi() {
  if (!controls.wallSurfaceControls) {
    return;
  }
  if (state.room.selectedChamferId) {
    setWallPopoverMode("chamfer");
    const values = chamferEditorValues(state.room.selectedChamferId);
    controls.chamferEditAmount.value = values.amount;
    controls.chamferEditSegments.value = values.segments;
    return;
  }
  setWallPopoverMode("window");
  const selectedWall = state.room.shape === "box" && BOX_WALL_SURFACES.includes(state.room.selectedSurface);
  const missingWall = state.room.shape === "box" && BOX_WALL_SURFACES.includes(state.room.selectedMissingSurface);
  const selectedSliceCap = Boolean(state.room.selectedSliceCap);
  controls.wallSurfaceControls.hidden = !missingWall;
  controls.removeWall.hidden = !selectedWall;
  controls.addWall.hidden = !missingWall;

  const hideWindowPlacement = Boolean(missingWall);
  controls.windowWidth.closest("label").hidden = hideWindowPlacement;
  controls.windowHeight.closest("label").hidden = hideWindowPlacement;
  controls.placeWindow.hidden = hideWindowPlacement;
  if (hideWindowPlacement) {
    controls.windowEditControls.hidden = true;
  }
  if (selectedSliceCap) {
    controls.placeWindow.textContent = sliceCapPatchKind() === "wall" ? "place wall patch" : "place window";
    controls.wallSurfaceControls.hidden = true;
    controls.removeWall.hidden = true;
    controls.windowWidth.closest("label").hidden = false;
    controls.windowHeight.closest("label").hidden = false;
    controls.placeWindow.hidden = false;
  }
}

function updateWindowPositionFromSliders() {
  const target = selectedWindowEditorTarget();
  if (!target) {
    return;
  }

  if (target.type === "box") {
    target.opening.x = Number(controls.windowOffsetX.value) || 0;
    target.opening.y = Number(controls.windowOffsetY.value) || 0;
    clampBoxOpeningToRoom(target.opening);
  } else if (target.type === "sliceCap") {
    target.opening.x = Number(controls.windowOffsetX.value) || 0;
    target.opening.y = Number(controls.windowOffsetY.value) || 0;
    target.opening.kind = sliceCapPatchKind();
    clampSliceCapOpening(target.opening);
  } else {
    target.opening.lon = degToRad(Number(controls.windowOffsetX.value) || 0);
    target.opening.lat = degToRad(clamp(Number(controls.windowOffsetY.value) || 0, -64, 64));
    target.opening.kind = openingKind();
  }

  makeRoom();
  updateWindowEditorUi();
  state.needsRender = true;
}

function centerSelectedWindow() {
  const target = selectedWindowEditorTarget();
  if (!target) {
    return;
  }
  pushUndoSnapshot();

  if (target.type === "box") {
    const limits = boxOpeningLimits(target.opening);
    target.opening.x = (limits.minX + limits.maxX) / 2;
    target.opening.y = (limits.minY + limits.maxY) / 2;
    clampBoxOpeningToRoom(target.opening);
  } else if (target.type === "sliceCap") {
    target.opening.x = 0;
    target.opening.y = 0;
    target.opening.kind = sliceCapPatchKind();
    clampSliceCapOpening(target.opening);
  } else {
    target.opening.lon = 0;
    target.opening.lat = 0;
    target.opening.kind = openingKind();
  }

  makeRoom();
  updateWindowEditorUi();
  state.needsRender = true;
}

function removeSelectedWindow() {
  const target = selectedWindowEditorTarget();
  if (!target) {
    return;
  }
  pushUndoSnapshot();

  if (target.type === "box") {
    state.room.boxOpenings = state.room.boxOpenings.filter((opening) => opening.id !== target.opening.id);
    state.room.selectedBoxOpeningId = null;
  } else if (target.type === "sliceCap") {
    state.slice.capOpenings = state.slice.capOpenings.filter((opening) => opening.id !== target.opening.id);
    state.room.selectedSliceCapOpeningId = null;
  } else {
    state.room.openings = state.room.openings.filter((opening) => opening.id !== target.opening.id);
    state.room.selectedOpeningId = null;
  }

  state.room.draftWindow = null;
  state.room.draftOpening = null;
  hideWallWindowPopover();
  makeRoom();
  updateOpeningUi();
  state.needsRender = true;
}

function removeSelectedBoxWall() {
  const surface = state.room.selectedSurface;
  if (!BOX_WALL_SURFACES.includes(surface)) {
    return;
  }
  pushUndoSnapshot();
  const beforeLayouts = boxWallSurfaceLayouts();
  if (!isBoxWallRemoved(surface)) {
    state.room.removedWalls.push(surface);
  }
  shiftOpeningsForWallLayoutChange(beforeLayouts, boxWallSurfaceLayouts());
  syncCeilingToBoxWallLayout(true);
  state.room.boxOpenings = state.room.boxOpenings.filter((opening) => opening.surface !== surface);
  state.room.selectedSurface = null;
  state.room.hoverSurface = null;
  state.room.selectedMissingSurface = null;
  state.room.hoverMissingSurface = null;
  state.room.selectedBoxOpeningId = null;
  hideWallWindowPopover();
  makeRoom();
  state.needsRender = true;
}

function applyChamferEditorToSelection(applyAll = false) {
  if (!state.room.selectedChamferId && !applyAll) {
    return;
  }
  pushUndoSnapshot();
  const amount = clamp(
    readNumber(controls.chamferEditAmount, state.room.chamferAmount),
    0,
    Math.max(0, Math.min(state.room.width, state.room.depth) / 2 - 0.02)
  );
  const segments = clamp(Math.round(readNumber(controls.chamferEditSegments, state.room.chamferSegments)), 1, 32);
  state.room.chamferEnabled = true;
  state.room.chamferOverrides ??= {};
  if (applyAll) {
    state.room.chamferAmount = amount;
    state.room.chamferSegments = segments;
    state.room.chamferOverrides = {};
  } else {
    state.room.chamferOverrides[state.room.selectedChamferId] = { amount, segments };
  }
  controls.boxChamferEnabled.checked = true;
  controls.boxChamferAmount.value = state.room.chamferAmount;
  controls.boxChamferSegments.value = state.room.chamferSegments;
  makeRoom();
  updateRoomUi();
  updateWindowEditorUi();
  state.needsRender = true;
}

function addSelectedBoxWall() {
  const surface = state.room.selectedMissingSurface;
  if (!BOX_WALL_SURFACES.includes(surface)) {
    return;
  }
  pushUndoSnapshot();
  const beforeLayouts = boxWallSurfaceLayouts();
  state.room.removedWalls = removedBoxWalls().filter((item) => item !== surface);
  shiftOpeningsForWallLayoutChange(beforeLayouts, boxWallSurfaceLayouts());
  syncCeilingToBoxWallLayout(true);
  state.room.selectedMissingSurface = null;
  state.room.hoverMissingSurface = null;
  state.room.selectedSurface = surface;
  hideWallWindowPopover();
  makeRoom();
  state.needsRender = true;
}

function showWallWindowPopover(event, label = "WINDOW") {
  if (!controls.wallWindowPopover) {
    return;
  }
  const title = controls.wallWindowPopover.querySelector(".panel-title");
  if (title) {
    title.textContent = label;
  }
  const stageRect = $(".stage-wrap").getBoundingClientRect();
  controls.wallWindowPopover.style.left = `${clamp(event.clientX - stageRect.left + 12, 8, stageRect.width - 210)}px`;
  controls.wallWindowPopover.style.top = `${clamp(event.clientY - stageRect.top + 12, 8, stageRect.height - 250)}px`;
  controls.wallWindowPopover.hidden = false;
}

function selectBoxWindowOpening(opening, event) {
  if (!opening) {
    return;
  }
  state.room.selectedBoxOpeningId = opening.id;
  state.room.selectedOpeningId = null;
  state.room.selectedSurface = null;
  state.room.selectedMissingSurface = null;
  state.room.selectedSliceCap = false;
  state.room.hoverSliceCap = false;
  state.room.selectedSliceCapOpeningId = null;
  state.room.selectedChamferId = null;
  state.room.hoverSurface = null;
  state.room.hoverMissingSurface = null;
  state.room.hoverSliceCap = false;
  state.room.placingWindow = false;
  state.room.placingSliceCapPatch = false;
  state.room.pendingWindow = null;
  state.room.draftWindow = null;
  state.room.draftOpening = null;
  state.slice.draftCapOpening = null;
  state.slice.pendingCapOpening = null;
  controls.windowWidth.value = opening.width;
  controls.windowHeight.value = opening.height;
  controls.placeWindow.textContent = "update window";
  showWallWindowPopover(event);
  updateWindowEditorUi();
  document.querySelector(".app-shell")?.classList.remove("placing-window");
  makeRoom();
  state.needsRender = true;
}

function selectSphereOpening(opening, event) {
  if (!opening) {
    return;
  }
  state.room.selectedOpeningId = opening.id;
  state.room.selectedBoxOpeningId = null;
  state.room.selectedSurface = null;
  state.room.selectedMissingSurface = null;
  state.room.selectedSliceCap = false;
  state.room.hoverSliceCap = false;
  state.room.selectedSliceCapOpeningId = null;
  state.room.selectedChamferId = null;
  state.room.placingOpening = false;
  state.room.draftOpening = null;
  state.room.pendingWindow = null;
  state.slice.draftCapOpening = null;
  state.slice.pendingCapOpening = null;
  controls.windowWidth.value = opening.longEdge;
  controls.windowHeight.value = opening.shortEdge;
  controls.placeWindow.textContent = "update window";
  showWallWindowPopover(event, opening.kind === "wall" ? "WALL PATCH" : "WINDOW");
  updateWindowEditorUi();
  document.querySelector(".app-shell")?.classList.remove("placing-opening");
  makeRoom();
  state.needsRender = true;
}

function selectSphereSurface(direction, event) {
  if (!direction) {
    return;
  }
  state.room.selectedOpeningId = null;
  state.room.selectedBoxOpeningId = null;
  state.room.selectedSurface = null;
  state.room.selectedMissingSurface = null;
  state.room.selectedSliceCap = false;
  state.room.selectedSliceCapOpeningId = null;
  state.room.selectedChamferId = null;
  state.room.placingOpening = false;
  state.room.pendingWindow = {
    width: clamp(Number(controls.windowWidth.value) || Number(controls.openingLong.value) || 1.6, 0.2, 8),
    height: clamp(Number(controls.windowHeight.value) || Number(controls.openingShort.value) || 1.1, 0.2, 6),
  };
  state.room.draftOpening = makeSphereOpeningFromDirection(direction, state.room.pendingWindow);
  state.slice.draftCapOpening = null;
  state.slice.pendingCapOpening = null;
  controls.placeWindow.textContent = "place window";
  showWallWindowPopover(event, openingKind() === "wall" ? "WALL PATCH" : "WINDOW");
  updateWindowEditorUi();
  makeRoom();
  state.needsRender = true;
}

function selectBoxWall(hit, event) {
  state.room.selectedSurface = hit.surface;
  state.room.hoverSurface = hit.surface;
  state.room.selectedMissingSurface = null;
  state.room.hoverMissingSurface = null;
  state.room.selectedSliceCap = false;
  state.room.hoverSliceCap = false;
  state.room.selectedSliceCapOpeningId = null;
  state.room.selectedChamferId = null;
  state.room.selectedBoxOpeningId = null;
  state.room.placingWindow = false;
  state.room.placingSliceCapPatch = false;
  state.room.pendingWindow = null;
  state.room.draftWindow = null;
  state.room.draftOpening = null;
  state.slice.draftCapOpening = null;
  state.slice.pendingCapOpening = null;
  controls.placeWindow.textContent = "place window";
  showWallWindowPopover(event);
  updateWindowEditorUi();
  makeRoom();
  state.needsRender = true;
}

function selectSliceCapSurface(hit, event) {
  state.room.selectedSliceCap = true;
  state.room.hoverSliceCap = true;
  state.room.selectedSurface = null;
  state.room.hoverSurface = null;
  state.room.selectedMissingSurface = null;
  state.room.hoverMissingSurface = null;
  state.room.selectedBoxOpeningId = null;
  state.room.selectedSliceCapOpeningId = null;
  state.room.selectedChamferId = null;
  state.room.placingWindow = false;
  state.room.placingSliceCapPatch = false;
  state.room.pendingWindow = null;
  state.room.draftWindow = null;
  state.room.draftOpening = null;
  state.slice.draftCapOpening = makeSliceCapOpeningFromHit(hit, {
    width: clamp(Number(controls.windowWidth.value) || 1.6, 0.2, 8),
    height: clamp(Number(controls.windowHeight.value) || 1.1, 0.2, 6),
  });
  state.slice.pendingCapOpening = null;
  controls.placeWindow.textContent = sliceCapPatchKind() === "wall" ? "place wall patch" : "place window";
  showWallWindowPopover(event, state.slice.capMode === "window" ? "SLICE GLASS" : "SLICE WALL");
  updateWindowEditorUi();
  makeRoom();
  state.needsRender = true;
}

function selectSliceCapOpening(opening, event) {
  if (!opening) {
    return;
  }
  state.room.selectedSliceCapOpeningId = opening.id;
  state.room.selectedSliceCap = false;
  state.room.hoverSliceCap = false;
  state.room.selectedBoxOpeningId = null;
  state.room.selectedOpeningId = null;
  state.room.selectedSurface = null;
  state.room.selectedMissingSurface = null;
  state.room.selectedChamferId = null;
  state.room.placingWindow = false;
  state.room.placingSliceCapPatch = false;
  state.slice.draftCapOpening = null;
  state.slice.pendingCapOpening = null;
  controls.windowWidth.value = opening.width;
  controls.windowHeight.value = opening.height;
  controls.placeWindow.textContent = opening.kind === "wall" ? "update patch" : "update window";
  showWallWindowPopover(event, opening.kind === "wall" ? "WALL PATCH" : "WINDOW");
  updateWindowEditorUi();
  makeRoom();
  state.needsRender = true;
}

function selectChamfer(hit, event) {
  state.room.selectedChamferId = hit.id;
  state.room.hoverChamferId = hit.id;
  state.room.selectedSurface = null;
  state.room.hoverSurface = null;
  state.room.selectedMissingSurface = null;
  state.room.hoverMissingSurface = null;
  state.room.selectedSliceCap = false;
  state.room.hoverSliceCap = false;
  state.room.selectedSliceCapOpeningId = null;
  state.room.selectedBoxOpeningId = null;
  state.room.placingWindow = false;
  state.room.placingSliceCapPatch = false;
  state.slice.draftCapOpening = null;
  state.slice.pendingCapOpening = null;
  showWallWindowPopover(event, "CHAMFER");
  updateWindowEditorUi();
  makeRoom();
  state.needsRender = true;
}

function selectMissingBoxWall(hit, event) {
  state.room.selectedMissingSurface = hit.surface;
  state.room.hoverMissingSurface = hit.surface;
  state.room.selectedSurface = null;
  state.room.hoverSurface = null;
  state.room.selectedSliceCap = false;
  state.room.hoverSliceCap = false;
  state.room.selectedSliceCapOpeningId = null;
  state.room.selectedChamferId = null;
  state.room.selectedBoxOpeningId = null;
  state.room.placingWindow = false;
  state.room.placingSliceCapPatch = false;
  state.room.pendingWindow = null;
  state.room.draftWindow = null;
  state.room.draftOpening = null;
  state.slice.draftCapOpening = null;
  state.slice.pendingCapOpening = null;
  showWallWindowPopover(event, "WALL");
  updateWindowEditorUi();
  makeRoom();
  state.needsRender = true;
}

function hideWallWindowPopover() {
  if (controls.wallWindowPopover) {
    controls.wallWindowPopover.hidden = true;
  }
  updateWindowEditorUi();
}

function updateBoxWallHover(event) {
  if (state.room.shape !== "box" || state.room.placingWindow || state.room.placingSliceCapPatch || state.camera.dragging) {
    return;
  }
  const capHit = getSliceCapHit(event);
  const chamferHit = capHit ? null : getChamferHit(event);
  const hit = capHit || chamferHit ? null : getBoxWallHit(event);
  const missingHit = hit || capHit || chamferHit ? null : getBoxMissingWallHit(event);
  const nextSurface = hit?.surface || null;
  const nextMissingSurface = missingHit?.surface || null;
  const nextSliceCap = Boolean(capHit);
  const nextChamferId = chamferHit?.id || null;
  if (
    state.room.hoverSurface !== nextSurface ||
    state.room.hoverMissingSurface !== nextMissingSurface ||
    state.room.hoverSliceCap !== nextSliceCap ||
    state.room.hoverChamferId !== nextChamferId
  ) {
    state.room.hoverSurface = nextSurface;
    state.room.hoverMissingSurface = nextMissingSurface;
    state.room.hoverSliceCap = nextSliceCap;
    state.room.hoverChamferId = nextChamferId;
    makeRoom();
    state.needsRender = true;
  }
}

function beginWindowPlacement() {
  if (state.room.selectedSliceCapOpeningId && updateSelectedBoxOpeningSize()) {
    hideWallWindowPopover();
    controls.placeWindow.textContent = "place window";
    return;
  }
  if (state.room.selectedSliceCap) {
    state.slice.pendingCapOpening = {
      width: clamp(Number(controls.windowWidth.value) || 1.6, 0.2, 8),
      height: clamp(Number(controls.windowHeight.value) || 1.1, 0.2, 6),
    };
    state.room.placingSliceCapPatch = true;
    state.slice.draftCapOpening = null;
    hideWallWindowPopover();
    document.querySelector(".app-shell")?.classList.add("placing-window");
    return;
  }

  if (state.room.shape === "sphere") {
    if (state.room.selectedOpeningId && updateSelectedBoxOpeningSize()) {
      hideWallWindowPopover();
      controls.placeWindow.textContent = "place window";
      return;
    }
    state.room.pendingWindow = {
      width: clamp(Number(controls.windowWidth.value) || Number(controls.openingLong.value) || 1.6, 0.2, 8),
      height: clamp(Number(controls.windowHeight.value) || Number(controls.openingShort.value) || 1.1, 0.2, 6),
    };
    state.room.placingOpening = true;
    state.room.draftOpening = null;
    hideWallWindowPopover();
    document.querySelector(".app-shell")?.classList.add("placing-opening");
    updateOpeningUi();
    return;
  }

  if (state.room.selectedBoxOpeningId && updateSelectedBoxOpeningSize()) {
    hideWallWindowPopover();
    controls.placeWindow.textContent = "place window";
    return;
  }
  if (state.room.selectedMissingSurface) {
    addSelectedBoxWall();
    return;
  }
  if (!state.room.selectedSurface) {
    return;
  }
  state.room.pendingWindow = {
    width: clamp(Number(controls.windowWidth.value) || 1.6, 0.2, 8),
    height: clamp(Number(controls.windowHeight.value) || 1.1, 0.2, 6),
  };
  state.room.placingWindow = true;
  state.room.draftWindow = null;
  hideWallWindowPopover();
  document.querySelector(".app-shell")?.classList.add("placing-window");
}

function finishWindowPlacement(hit) {
  const opening = makeWindowFromHit(hit);
  if (!opening) {
    return false;
  }
  opening.id = state.room.nextBoxOpeningId;
  state.room.nextBoxOpeningId += 1;
  state.room.boxOpenings.push(opening);
  state.room.selectedBoxOpeningId = opening.id;
  addSymmetricBoxOpening(opening);
  state.room.placingWindow = false;
  state.room.pendingWindow = null;
  state.room.draftWindow = null;
  document.querySelector(".app-shell")?.classList.remove("placing-window");
  makeRoom();
  state.needsRender = true;
  return true;
}

function finishSliceCapPatchPlacement(hit) {
  const opening = makeSliceCapOpeningFromHit(hit);
  if (!opening) {
    return false;
  }
  state.slice.capOpenings ??= [];
  opening.id = state.slice.nextCapOpeningId || 1;
  state.slice.nextCapOpeningId = opening.id + 1;
  state.slice.capOpenings.push(opening);
  state.room.selectedSliceCapOpeningId = opening.id;
  state.room.selectedSliceCap = false;
  state.room.placingSliceCapPatch = false;
  state.slice.pendingCapOpening = null;
  state.slice.draftCapOpening = null;
  document.querySelector(".app-shell")?.classList.remove("placing-window");
  makeRoom();
  state.needsRender = true;
  return true;
}

function createObject(kind) {
  const preset = ASSET_PRESETS[kind] || ASSET_PRESETS.block;
  const offset = state.objects.length * 0.5;
  const object = {
    id: state.nextId,
    name: `${preset.label} ${String(state.nextId).padStart(2, "0")}`,
    kind,
    x: offset - 1,
    y: 0,
    z: offset - 0.5,
    width: preset.width,
    height: preset.height,
    depth: preset.depth,
    yaw: 0,
    pitch: 0,
    roll: 0,
    groundSnap: true,
  };
  clampObjectToRoom(object);

  state.nextId += 1;
  state.objects.push(object);
  state.selectedId = object.id;
  syncControlsFromObject();
  renderObjectList();
  rebuildObjects();
}

function applyGroundSnap(object) {
  if (!object.groundSnap) {
    return;
  }
  object.pitch = snapStep(object.pitch, 90);
  object.roll = snapStep(object.roll, 90);
}

function objectRotation(object) {
  return new THREE.Euler(
    degToRad(object.pitch),
    degToRad(object.yaw),
    degToRad(object.roll),
    "XYZ"
  );
}

function sliceRange() {
  const { room } = state;
  return Math.max(
    2,
    room.shape === "sphere"
      ? room.sphereRadius + room.sphereThickness + 1
      : Math.max(room.width, room.depth, room.height) * 0.62 + Math.max(room.boxShell, room.wallShell) + 1
  );
}

function sliceNormal() {
  return new THREE.Vector3(1, 0, 0)
    .applyEuler(
      new THREE.Euler(
        degToRad(state.slice.pitch),
        degToRad(state.slice.yaw),
        degToRad(state.slice.roll),
        "XYZ"
      )
    )
    .normalize();
}

function applySliceToGroup(group) {
  group.traverse((child) => {
    if (!child.material) {
      return;
    }
    if (child.userData.sliceCap) {
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material) => {
        material.clippingPlanes = null;
        material.needsUpdate = true;
      });
      return;
    }
    const skipBoxFloor =
      group === roomGroup &&
      state.room.shape === "box" &&
      !state.slice.includeBoxFloor &&
      child.userData.sliceRole === "floor";
    const activePlanes = state.slice.enabled && !skipBoxFloor ? [slicePlane] : null;
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach((material) => {
      material.clippingPlanes = activePlanes;
      material.clipShadows = state.slice.enabled;
      material.needsUpdate = true;
    });
  });
}

function applySliceClipping() {
  applySliceToGroup(roomGroup);
  applySliceToGroup(objectGroup);
}

function tagSliceRole(object, role) {
  object.traverse((child) => {
    child.userData.sliceRole = role;
  });
}

function roomSliceCapBounds() {
  const { room } = state;
  if (room.shape === "sphere") {
    return null;
  }
  const floorShellSize = clamp(Number.isFinite(Number(room.boxShell)) ? Number(room.boxShell) : 0.25, 0, 1.2);
  const wallShellSize = Math.max(0.01, clamp(Number.isFinite(Number(room.wallShell)) ? Number(room.wallShell) : 0.25, 0, 1.2));
  const wallBottomY = room.floorClosed ? -floorShellSize : 0;
  const bottomY = state.slice.includeBoxFloor ? -floorShellSize : wallBottomY;
  const topY = wallBottomY + room.height + (room.ceilingEnabled ? floorShellSize : 0);
  const leftPresent = !isBoxWallRemoved("left");
  const rightPresent = !isBoxWallRemoved("right");
  const backPresent = !isBoxWallRemoved("back");
  const frontPresent = !isBoxWallRemoved("front");
  return {
    minX: room.floorClosed && leftPresent ? -room.width / 2 - wallShellSize : -room.width / 2,
    maxX: room.floorClosed && rightPresent ? room.width / 2 + wallShellSize : room.width / 2,
    minY: Math.min(bottomY, topY),
    maxY: Math.max(bottomY, topY),
    minZ: room.floorClosed && backPresent ? -room.depth / 2 - wallShellSize : -room.depth / 2,
    maxZ: room.floorClosed && frontPresent ? room.depth / 2 + wallShellSize : room.depth / 2,
  };
}

function dedupePoints(points, tolerance = 0.0001) {
  const unique = [];
  points.forEach((point) => {
    if (!unique.some((item) => item.distanceToSquared(point) <= tolerance * tolerance)) {
      unique.push(point);
    }
  });
  return unique;
}

function orderPlanePoints(points, normal) {
  if (points.length < 3) {
    return points;
  }
  const center = points.reduce((sum, point) => sum.add(point), new THREE.Vector3()).multiplyScalar(1 / points.length);
  let tangentU = new THREE.Vector3(0, 1, 0).cross(normal);
  if (tangentU.lengthSq() < 0.0001) {
    tangentU = new THREE.Vector3(1, 0, 0).cross(normal);
  }
  tangentU.normalize();
  const tangentV = normal.clone().cross(tangentU).normalize();
  return [...points].sort((left, right) => {
    const leftDelta = left.clone().sub(center);
    const rightDelta = right.clone().sub(center);
    return Math.atan2(leftDelta.dot(tangentV), leftDelta.dot(tangentU)) -
      Math.atan2(rightDelta.dot(tangentV), rightDelta.dot(tangentU));
  });
}

function slicePlaneBoxIntersectionPoints(bounds, normal, offset) {
  const corners = [
    new THREE.Vector3(bounds.minX, bounds.minY, bounds.minZ),
    new THREE.Vector3(bounds.maxX, bounds.minY, bounds.minZ),
    new THREE.Vector3(bounds.maxX, bounds.maxY, bounds.minZ),
    new THREE.Vector3(bounds.minX, bounds.maxY, bounds.minZ),
    new THREE.Vector3(bounds.minX, bounds.minY, bounds.maxZ),
    new THREE.Vector3(bounds.maxX, bounds.minY, bounds.maxZ),
    new THREE.Vector3(bounds.maxX, bounds.maxY, bounds.maxZ),
    new THREE.Vector3(bounds.minX, bounds.maxY, bounds.maxZ),
  ];
  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ];
  const epsilon = 0.00001;
  const points = [];
  edges.forEach(([leftIndex, rightIndex]) => {
    const left = corners[leftIndex];
    const right = corners[rightIndex];
    const leftDistance = normal.dot(left) - offset;
    const rightDistance = normal.dot(right) - offset;
    if (Math.abs(leftDistance) <= epsilon) {
      points.push(left.clone());
    }
    if (Math.abs(rightDistance) <= epsilon) {
      points.push(right.clone());
    }
    if (leftDistance * rightDistance < 0) {
      const amount = leftDistance / (leftDistance - rightDistance);
      points.push(left.clone().lerp(right, amount));
    }
  });
  return orderPlanePoints(dedupePoints(points), normal);
}

function slicePlaneSphereIntersectionPoints(normal, offset) {
  const radius = sphereRadius() + Math.max(0, Number(state.room.sphereThickness) || 0);
  const center = sphereCenter();
  const distance = normal.dot(center) - offset;
  if (Math.abs(distance) >= radius) {
    return [];
  }
  const circleCenter = center.clone().addScaledVector(normal, -distance);
  const circleRadius = Math.sqrt(Math.max(0, radius * radius - distance * distance));
  let tangentU = new THREE.Vector3(0, 1, 0).cross(normal);
  if (tangentU.lengthSq() < 0.0001) {
    tangentU = new THREE.Vector3(1, 0, 0).cross(normal);
  }
  tangentU.normalize();
  const tangentV = normal.clone().cross(tangentU).normalize();
  const segments = clamp(Math.round(sphereSegmentCount() / 4), 48, 240);
  const points = [];
  for (let index = 0; index < segments; index += 1) {
    const angle = (index / segments) * Math.PI * 2;
    points.push(
      circleCenter
        .clone()
        .addScaledVector(tangentU, Math.cos(angle) * circleRadius)
        .addScaledVector(tangentV, Math.sin(angle) * circleRadius)
    );
  }
  return points;
}

function currentSliceCapPoints() {
  const normal = sliceNormal();
  const offset = state.slice.offset;
  return {
    normal,
    points: state.room.shape === "sphere"
      ? slicePlaneSphereIntersectionPoints(normal, offset)
      : slicePlaneBoxIntersectionPoints(roomSliceCapBounds(), normal, offset),
  };
}

function sliceCapFrame(points, normal) {
  if (points.length < 3) {
    return null;
  }
  const center = points.reduce((sum, point) => sum.add(point), new THREE.Vector3()).multiplyScalar(1 / points.length);
  let tangentU = new THREE.Vector3(0, 1, 0).cross(normal);
  if (tangentU.lengthSq() < 0.0001) {
    tangentU = new THREE.Vector3(1, 0, 0).cross(normal);
  }
  tangentU.normalize();
  const tangentV = normal.clone().cross(tangentU).normalize();
  const localPoints = points.map((point) => {
    const delta = point.clone().sub(center);
    return { x: delta.dot(tangentU), y: delta.dot(tangentV) };
  });
  const bounds = localPoints.reduce(
    (box, point) => ({
      minX: Math.min(box.minX, point.x),
      maxX: Math.max(box.maxX, point.x),
      minY: Math.min(box.minY, point.y),
      maxY: Math.max(box.maxY, point.y),
    }),
    { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity }
  );
  return { center, tangentU, tangentV, localPoints, bounds };
}

function pointInLocalPolygon(point, polygon) {
  let inside = false;
  for (let index = 0, previous = polygon.length - 1; index < polygon.length; previous = index, index += 1) {
    const currentPoint = polygon[index];
    const previousPoint = polygon[previous];
    const intersects =
      currentPoint.y > point.y !== previousPoint.y > point.y &&
      point.x < ((previousPoint.x - currentPoint.x) * (point.y - currentPoint.y)) / (previousPoint.y - currentPoint.y || 0.000001) + currentPoint.x;
    if (intersects) {
      inside = !inside;
    }
  }
  return inside;
}

function sliceCapPatchKind() {
  return state.slice.capMode === "window" ? "wall" : "window";
}

function clampSliceCapOpening(opening, frame = null) {
  const capData = currentSliceCapPoints();
  const resolvedFrame = frame || sliceCapFrame(capData.points, capData.normal);
  if (!resolvedFrame) {
    return opening;
  }
  const width = clamp(Number(opening.width) || 1.6, 0.2, Math.max(0.2, resolvedFrame.bounds.maxX - resolvedFrame.bounds.minX));
  const height = clamp(Number(opening.height) || 1.1, 0.2, Math.max(0.2, resolvedFrame.bounds.maxY - resolvedFrame.bounds.minY));
  opening.width = width;
  opening.height = height;
  opening.x = clamp(
    Number(opening.x) || 0,
    resolvedFrame.bounds.minX + width / 2,
    resolvedFrame.bounds.maxX - width / 2
  );
  opening.y = clamp(
    Number(opening.y) || 0,
    resolvedFrame.bounds.minY + height / 2,
    resolvedFrame.bounds.maxY - height / 2
  );
  return opening;
}

function makeSliceCapOpeningFromHit(hit, size = state.slice.pendingCapOpening) {
  if (!hit || !size) {
    return null;
  }
  const capData = currentSliceCapPoints();
  const frame = sliceCapFrame(capData.points, capData.normal);
  if (!frame) {
    return null;
  }
  const delta = hit.point.clone().sub(frame.center);
  const opening = {
    id: null,
    kind: sliceCapPatchKind(),
    width: clamp(Number(size.width) || 1.6, 0.2, 8),
    height: clamp(Number(size.height) || 1.1, 0.2, 6),
    x: delta.dot(frame.tangentU),
    y: delta.dot(frame.tangentV),
  };
  return clampSliceCapOpening(opening, frame);
}

function createExtrudedPolygonGeometry(points, normal, thickness) {
  const halfThickness = Math.max(0.002, thickness / 2);
  const positions = [];
  const indices = [];
  const front = points.map((point) => point.clone().addScaledVector(normal, halfThickness));
  const back = points.map((point) => point.clone().addScaledVector(normal, -halfThickness));
  [...front, ...back].forEach((point) => positions.push(point.x, point.y, point.z));
  const count = points.length;
  for (let index = 1; index < count - 1; index += 1) {
    indices.push(0, index, index + 1);
    indices.push(count, count + index + 1, count + index);
  }
  for (let index = 0; index < count; index += 1) {
    const next = (index + 1) % count;
    indices.push(index, next, count + next);
    indices.push(index, count + next, count + index);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createSliceCapEdgeGeometry(points, normal, thickness) {
  const halfThickness = Math.max(0.002, thickness / 2);
  const positions = [];
  const front = points.map((point) => point.clone().addScaledVector(normal, halfThickness));
  const back = points.map((point) => point.clone().addScaledVector(normal, -halfThickness));
  const addSegment = (start, end) => {
    positions.push(start.x, start.y, start.z, end.x, end.y, end.z);
  };
  for (let index = 0; index < points.length; index += 1) {
    const next = (index + 1) % points.length;
    addSegment(front[index], front[next]);
    addSegment(back[index], back[next]);
    addSegment(front[index], back[index]);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return geometry;
}

function addSliceCapDotGrid(group, frame, normal) {
  const spacing = 0.085;
  const positions = [];
  for (let x = frame.bounds.minX + spacing; x <= frame.bounds.maxX - spacing; x += spacing) {
    for (let y = frame.bounds.minY + spacing; y <= frame.bounds.maxY - spacing; y += spacing) {
      if (!pointInLocalPolygon({ x, y }, frame.localPoints)) {
        continue;
      }
      const point = frame.center
        .clone()
        .addScaledVector(frame.tangentU, x)
        .addScaledVector(frame.tangentV, y)
        .addScaledVector(normal, 0.026);
      positions.push(point.x, point.y, point.z);
    }
  }
  if (!positions.length) {
    return;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const dots = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: 0x6f6f6f,
      depthWrite: false,
      opacity: state.display.wireframe ? 0.52 : 0.38,
      size: state.display.wireframe ? 0.032 : 0.028,
      sizeAttenuation: true,
      transparent: true,
    })
  );
  dots.raycast = () => {};
  dots.userData.sliceCap = true;
  group.add(dots);
}

function sliceCapOpeningWorld(opening, frame, normal, offset = 0) {
  return frame.center
    .clone()
    .addScaledVector(frame.tangentU, opening.x)
    .addScaledVector(frame.tangentV, opening.y)
    .addScaledVector(normal, offset);
}

function addSliceCapOpeningVisual(group, opening, frame, normal, thickness, draft = false) {
  const isWallPatch = opening.kind === "wall";
  const patchThickness = isWallPatch ? Math.max(0.018, thickness * 0.62) : 0.002;
  const geometry = isWallPatch
    ? new THREE.BoxGeometry(opening.width, opening.height, patchThickness)
    : new THREE.PlaneGeometry(opening.width, opening.height);
  const material = isWallPatch ? makeMaterial(0xf4f4f4, 0.82) : makeGlassMaterial();
  if (draft) {
    material.opacity = Math.max(material.opacity || 0.3, 0.36);
    material.depthTest = false;
    material.depthWrite = false;
    material.transparent = true;
  }
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(sliceCapOpeningWorld(opening, frame, normal, thickness / 2 + 0.02));
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
  mesh.renderOrder = draft ? 14 : 2;
  mesh.castShadow = isWallPatch;
  mesh.receiveShadow = true;
  mesh.userData.sliceCap = true;
  mesh.userData.sliceCapOpeningId = opening.id || null;
  tagSliceRole(mesh, isWallPatch ? "wall" : "window");
  group.add(mesh);

  if (showOutlineLines() || draft) {
    const outline = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      makeLineMaterial(draft || opening.id === state.room.selectedSliceCapOpeningId ? 1 : 0.72)
    );
    outline.position.copy(mesh.position);
    outline.quaternion.copy(mesh.quaternion);
    outline.renderOrder = draft ? 15 : 3;
    outline.userData.sliceCap = true;
    outline.userData.sliceCapOpeningId = opening.id || null;
    tagSliceRole(outline, isWallPatch ? "wall" : "window");
    group.add(outline);
  }
}

function addSliceEndCap(group) {
  if (!state.slice.enabled || state.slice.capMode === "none") {
    return;
  }
  const { normal, points } = currentSliceCapPoints();
  if (points.length < 3) {
    return;
  }
  const mode = state.slice.capMode === "window" ? "window" : "wall";
  const thickness =
    mode === "window"
      ? Math.max(0.018, Number(state.room.wallShell || state.room.sphereThickness || 0.12) * 0.18)
      : Math.max(0.01, Number(state.room.wallShell || state.room.sphereThickness || 0.12));
  const geometry = createExtrudedPolygonGeometry(points, normal, thickness);
  const active = state.room.selectedSliceCap || state.room.hoverSliceCap;
  const material = mode === "window" ? makeGlassMaterial() : makeMaterial(active ? 0xe7e7e7 : 0xf1f1f1, 0.84);
  material.side = THREE.DoubleSide;
  if (active && state.display.wireframe) {
    material.color.set(0xe3e3e3);
    material.opacity = Math.max(material.opacity || 0.08, 0.16);
    material.transparent = true;
  }
  const cap = new THREE.Mesh(geometry, material);
  cap.castShadow = mode === "wall";
  cap.receiveShadow = true;
  cap.userData.sliceCap = true;
  cap.userData.sliceCapSurface = true;
  cap.userData.sliceCapMode = mode;
  tagSliceRole(cap, mode);
  group.add(cap);

  const frame = sliceCapFrame(points, normal);
  if (active && frame) {
    addSliceCapDotGrid(group, frame, normal);
  }

  if (showOutlineLines()) {
    const edge = new THREE.LineSegments(createSliceCapEdgeGeometry(points, normal, thickness), makeLineMaterial(active ? 1 : 0.92));
    edge.userData.sliceCap = true;
    edge.userData.sliceCapSurface = true;
    edge.userData.sliceCapMode = mode;
    tagSliceRole(edge, mode);
    group.add(edge);
  }

  if (frame) {
    state.slice.capOpenings ??= [];
    state.slice.capOpenings.forEach((opening) => {
      opening.kind ||= sliceCapPatchKind();
      clampSliceCapOpening(opening, frame);
      addSliceCapOpeningVisual(group, opening, frame, normal, thickness);
    });
    if (state.slice.draftCapOpening) {
      addSliceCapOpeningVisual(group, state.slice.draftCapOpening, frame, normal, thickness, true);
    }
  }
}

function createVerticalChamferGeometry(cornerX, cornerZ, signX, signZ, radius, bottomY, topY, segments) {
  const centerX = cornerX - signX * radius;
  const centerZ = cornerZ - signZ * radius;
  const positions = [];
  const indices = [];
  const safeSegments = clamp(Math.round(segments), 1, 32);

  for (let index = 0; index <= safeSegments; index += 1) {
    const angle = (index / safeSegments) * (Math.PI / 2);
    const x = centerX + signX * Math.cos(angle) * radius;
    const z = centerZ + signZ * Math.sin(angle) * radius;
    positions.push(x, bottomY, z, x, topY, z);
  }

  for (let index = 0; index < safeSegments; index += 1) {
    const base = index * 2;
    indices.push(base, base + 1, base + 3);
    indices.push(base, base + 3, base + 2);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createVerticalChamferLineGeometry(cornerX, cornerZ, signX, signZ, radius, bottomY, topY, segments) {
  const centerX = cornerX - signX * radius;
  const centerZ = cornerZ - signZ * radius;
  const safeSegments = clamp(Math.round(segments), 1, 32);
  const bottom = [];
  const top = [];
  const positions = [];
  for (let index = 0; index <= safeSegments; index += 1) {
    const angle = (index / safeSegments) * (Math.PI / 2);
    const x = centerX + signX * Math.cos(angle) * radius;
    const z = centerZ + signZ * Math.sin(angle) * radius;
    bottom.push(new THREE.Vector3(x, bottomY, z));
    top.push(new THREE.Vector3(x, topY, z));
  }
  const add = (start, end) => positions.push(start.x, start.y, start.z, end.x, end.y, end.z);
  for (let index = 0; index < safeSegments; index += 1) {
    add(bottom[index], bottom[index + 1]);
    add(top[index], top[index + 1]);
  }
  add(bottom[0], top[0]);
  add(bottom[bottom.length - 1], top[top.length - 1]);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return geometry;
}

function createHorizontalChamferGeometry(axis, start, end, fixedSide, sideSign, cornerY, ySign, radius, segments) {
  const safeSegments = clamp(Math.round(segments), 1, 32);
  const positions = [];
  const indices = [];
  const centerY = cornerY - ySign * radius;
  const centerSide = fixedSide - sideSign * radius;
  const lengthValues = [start, end];

  lengthValues.forEach((lengthValue) => {
    for (let index = 0; index <= safeSegments; index += 1) {
      const angle = (index / safeSegments) * (Math.PI / 2);
      const side = centerSide + sideSign * Math.cos(angle) * radius;
      const y = centerY + ySign * Math.sin(angle) * radius;
      if (axis === "x") {
        positions.push(lengthValue, y, side);
      } else {
        positions.push(side, y, lengthValue);
      }
    }
  });

  const row = safeSegments + 1;
  for (let index = 0; index < safeSegments; index += 1) {
    const a = index;
    const b = index + 1;
    const c = row + index;
    const d = row + index + 1;
    indices.push(a, c, b);
    indices.push(b, c, d);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function addChamferSurface(group, geometry, material, opacity = 0.42, chamferId = "chamfer") {
  const active = state.room.selectedChamferId === chamferId || state.room.hoverChamferId === chamferId;
  const mesh = new THREE.Mesh(geometry, material.clone());
  if (active) {
    mesh.material.color.set(0xe5e5e5);
    mesh.material.opacity = Math.max(mesh.material.opacity || 0.08, state.display.wireframe ? 0.2 : 0.88);
    mesh.material.transparent = true;
  }
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.chamferId = chamferId;
  tagSliceRole(mesh, "wall");
  group.add(mesh);

  if (!showOutlineLines()) {
    return;
  }
  const lines = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), makeLineMaterial(active ? 1 : opacity));
  lines.userData.chamferId = chamferId;
  tagSliceRole(lines, "wall");
  group.add(lines);
}

function boxChamferWallBounds() {
  const thickness = Math.max(0.01, clamp(Number.isFinite(Number(state.room.wallShell)) ? Number(state.room.wallShell) : 0, 0, 1.2));
  const leftPresent = !isBoxWallRemoved("left");
  const rightPresent = !isBoxWallRemoved("right");
  const backPresent = !isBoxWallRemoved("back");
  const frontPresent = !isBoxWallRemoved("front");
  return {
    minX: leftPresent ? -state.room.width / 2 - thickness : -state.room.width / 2,
    maxX: rightPresent ? state.room.width / 2 + thickness : state.room.width / 2,
    minZ: backPresent ? -state.room.depth / 2 - thickness : -state.room.depth / 2,
    maxZ: frontPresent ? state.room.depth / 2 + thickness : state.room.depth / 2,
  };
}

function boxChamferCeilingBounds(fallbackBounds) {
  if (!state.room.ceilingEnabled) {
    return fallbackBounds;
  }
  const ceiling = activeBoxCeilingLayout();
  return {
    minX: ceiling.centerX - ceiling.width / 2,
    maxX: ceiling.centerX + ceiling.width / 2,
    minZ: ceiling.centerZ - ceiling.depth / 2,
    maxZ: ceiling.centerZ + ceiling.depth / 2,
  };
}

function chamferOverride(id) {
  state.room.chamferOverrides ??= {};
  return state.room.chamferOverrides[id] || null;
}

function chamferEditorValues(id = state.room.selectedChamferId) {
  const override = id ? chamferOverride(id) : null;
  return {
    amount: override?.amount ?? state.room.chamferAmount,
    segments: override?.segments ?? state.room.chamferSegments,
  };
}

function addBoxChamfers(group, wallBottomY, wallTopY) {
  if (!state.room.chamferEnabled) {
    return;
  }
  const radiusLimit = Math.max(0.02, Math.min(state.room.width, state.room.depth, Math.max(0.1, wallTopY - wallBottomY)) / 2 - 0.02);
  const material = makeMaterial(0xf6f6f6, 0.82);
  material.side = THREE.DoubleSide;
  const wallBounds = boxChamferWallBounds();
  const topBounds = boxChamferCeilingBounds(wallBounds);
  const getConfig = (id) => {
    const values = chamferEditorValues(id);
    return {
      radius: clamp(Number(values.amount) || 0, 0, radiusLimit),
      segments: clamp(Math.round(Number(values.segments) || 1), 1, 32),
    };
  };
  const addHorizontalPiece = (bounds, y, ySign, prefix, side, axis, fixedSide, sideSign) => {
    const id = `${prefix}-${side}`;
    const { radius, segments } = getConfig(id);
    if (radius <= 0.001) {
      return;
    }
    const xStart = bounds.minX + radius;
    const xEnd = bounds.maxX - radius;
    const zStart = bounds.minZ + radius;
    const zEnd = bounds.maxZ - radius;
    if (axis === "x" && xEnd > xStart) {
      addChamferSurface(group, createHorizontalChamferGeometry("x", xStart, xEnd, fixedSide, sideSign, y, ySign, radius, segments), material, 0.38, id);
    }
    if (axis === "z" && zEnd > zStart) {
      addChamferSurface(group, createHorizontalChamferGeometry("z", zStart, zEnd, fixedSide, sideSign, y, ySign, radius, segments), material, 0.38, id);
    }
  };
  const addHorizontal = (bounds, y, ySign, prefix = "edge") => {
    addHorizontalPiece(bounds, y, ySign, prefix, "back", "x", bounds.minZ, -1);
    addHorizontalPiece(bounds, y, ySign, prefix, "front", "x", bounds.maxZ, 1);
    addHorizontalPiece(bounds, y, ySign, prefix, "left", "z", bounds.minX, -1);
    addHorizontalPiece(bounds, y, ySign, prefix, "right", "z", bounds.maxX, 1);
  };

  const corners = [
    { x: wallBounds.minX, z: wallBounds.minZ, sx: -1, sz: -1, walls: ["left", "back"] },
    { x: wallBounds.maxX, z: wallBounds.minZ, sx: 1, sz: -1, walls: ["right", "back"] },
    { x: wallBounds.maxX, z: wallBounds.maxZ, sx: 1, sz: 1, walls: ["right", "front"] },
    { x: wallBounds.minX, z: wallBounds.maxZ, sx: -1, sz: 1, walls: ["left", "front"] },
  ];

  corners.forEach((corner) => {
    if (corner.walls.some((surface) => isBoxWallRemoved(surface))) {
      return;
    }
    const id = `vertical-${corner.walls.join("-")}`;
    const { radius, segments } = getConfig(id);
    if (radius <= 0.001) {
      return;
    }
    addChamferSurface(
      group,
      createVerticalChamferGeometry(corner.x, corner.z, corner.sx, corner.sz, radius, wallBottomY, wallTopY, segments),
      material,
      0.5,
      id
    );
  });

  if (state.room.floorChamferEnabled) {
    addHorizontal(wallBounds, wallBottomY, -1, "floor-outer");
    const innerBounds = {
      minX: -state.room.width / 2,
      maxX: state.room.width / 2,
      minZ: -state.room.depth / 2,
      maxZ: state.room.depth / 2,
    };
    const addInner = (bounds, y) => {
      addHorizontalPiece(bounds, y, 1, "floor-inner", "back", "x", bounds.minZ, 1);
      addHorizontalPiece(bounds, y, 1, "floor-inner", "front", "x", bounds.maxZ, -1);
      addHorizontalPiece(bounds, y, 1, "floor-inner", "left", "z", bounds.minX, 1);
      addHorizontalPiece(bounds, y, 1, "floor-inner", "right", "z", bounds.maxX, -1);
    };
    addInner(innerBounds, 0);
  }
  addHorizontal(topBounds, wallTopY, 1, "top");
}

function createSphereFloorCapGeometry(radius, thickness) {
  const depth = clamp(thickness, 0, radius);
  if (depth <= 0.001) {
    const geometry = new THREE.CircleGeometry(radius, 128);
    geometry.rotateX(-Math.PI / 2);
    geometry.translate(0, radius, 0);
    return geometry;
  }

  const radialSegments = 128;
  const rings = Math.max(4, Math.ceil(8 + (depth / radius) * 16));
  const vertices = [];
  const indices = [];

  for (let ring = 0; ring <= rings; ring += 1) {
    const offset = (depth * ring) / rings;
    const y = radius - offset;
    const ringRadius = Math.sqrt(Math.max(0, radius * radius - offset * offset));
    for (let segment = 0; segment < radialSegments; segment += 1) {
      const angle = (segment / radialSegments) * Math.PI * 2;
      vertices.push(Math.cos(angle) * ringRadius, y, Math.sin(angle) * ringRadius);
    }
  }

  for (let ring = 0; ring < rings; ring += 1) {
    for (let segment = 0; segment < radialSegments; segment += 1) {
      const next = (segment + 1) % radialSegments;
      const a = ring * radialSegments + segment;
      const b = ring * radialSegments + next;
      const c = (ring + 1) * radialSegments + segment;
      const d = (ring + 1) * radialSegments + next;
      indices.push(a, c, b, b, c, d);
    }
  }

  const topCenter = vertices.length / 3;
  vertices.push(0, radius, 0);
  for (let segment = 0; segment < radialSegments; segment += 1) {
    const next = (segment + 1) % radialSegments;
    indices.push(topCenter, segment, next);
  }

  const bottomCenter = vertices.length / 3;
  vertices.push(0, radius - depth, 0);
  const bottomStart = rings * radialSegments;
  for (let segment = 0; segment < radialSegments; segment += 1) {
    const next = (segment + 1) % radialSegments;
    indices.push(bottomCenter, bottomStart + next, bottomStart + segment);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function updateSliceUi() {
  const range = sliceRange();
  controls.sliceOffset.min = String(-range);
  controls.sliceOffset.max = String(range);
  controls.sliceOffset.value = state.slice.offset;
  controls.sliceYaw.value = normalizeAngle(state.slice.yaw);
  controls.slicePitch.value = state.slice.pitch;
  controls.sliceRoll.value = state.slice.roll;
  controls.sliceEnabled.checked = state.slice.enabled;
  controls.sliceIncludeFloor.checked = state.slice.includeBoxFloor;
  controls.sliceIncludeFloorRow.hidden = state.room.shape !== "box";
  controls.sliceCapButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.sliceCap === state.slice.capMode);
  });
  controls.sliceOffsetOut.value = Number(state.slice.offset).toFixed(1).replace(/\.0$/, "");
  controls.sliceYawOut.value = String(normalizeAngle(state.slice.yaw));
  controls.slicePitchOut.value = String(state.slice.pitch);
  controls.sliceRollOut.value = String(state.slice.roll);
}

function readSliceControls() {
  const range = sliceRange();
  state.slice.enabled = controls.sliceEnabled.checked;
  state.slice.includeBoxFloor = controls.sliceIncludeFloor.checked;
  if (!["none", "wall", "window"].includes(state.slice.capMode)) {
    state.slice.capMode = "none";
  }
  state.slice.capOpenings ??= [];
  state.slice.nextCapOpeningId ??= 1;
  state.slice.offset = clamp(Number(controls.sliceOffset.value) || 0, -range, range);
  state.slice.yaw = normalizeAngle(Number(controls.sliceYaw.value) || 0);
  state.slice.pitch = clamp(Number(controls.slicePitch.value) || 0, -180, 180);
  state.slice.roll = clamp(Number(controls.sliceRoll.value) || 0, -180, 180);
}

function updateSlicePlane() {
  readSliceControls();
  const normal = sliceNormal();
  slicePlane.set(normal, -state.slice.offset);

  const size = sliceRange() * 2.25;
  sliceGroup.visible = false;
  sliceGroup.position.copy(normal.clone().multiplyScalar(state.slice.offset));
  sliceGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
  sliceGroup.scale.set(size, size, 1);

  updateSliceUi();
  applySliceClipping();
  state.needsRender = true;
}

function makeRoom() {
  clearGroup(roomGroup);
  const {
    width,
    depth,
    height,
    boxShell,
    wallShell,
    floorClosed,
    shape,
    sphereMaterial,
    sphereThickness,
  } = state.room;
  const floorShellSize = clamp(Number.isFinite(Number(boxShell)) ? Number(boxShell) : 0.25, 0, 1.2);
  const wallShellSize = clamp(Number.isFinite(Number(wallShell)) ? Number(wallShell) : 0.25, 0, 1.2);
  const sphereFloorShellSize = clamp(
    Number.isFinite(Number(state.room.sphereFloorShell)) ? Number(state.room.sphereFloorShell) : 0.25,
    0,
    sphereRadius()
  );
  const floorVisualThickness = Math.max(0.01, floorShellSize);
  const wallVisualThickness = Math.max(0.01, wallShellSize);

  const floorMaterial = makeMaterial(0xf7f7f7, 0.82);
  floorMaterial.side = THREE.DoubleSide;
  const gridMaterial = makeLineMaterial(state.display.wireframe ? 0.54 : 0.28);
  const sphereFloorY = sphereRadius();
  const hasFloor = shape === "box" || state.room.sphereFloorEnabled !== false;

  if (hasFloor) {
    const floorGeometry =
      shape === "sphere"
        ? createSphereFloorCapGeometry(sphereRadius(), sphereFloorShellSize)
        : floorShellSize <= 0
          ? new THREE.PlaneGeometry(width, depth)
          : new THREE.BoxGeometry(width, floorVisualThickness, depth);
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    if (shape === "sphere") {
      floor.rotation.set(0, 0, 0);
      floor.position.set(0, 0, 0);
    } else if (floorShellSize <= 0) {
      floor.rotation.x = -Math.PI / 2;
    } else {
      floor.position.y = -floorVisualThickness / 2;
    }
    floor.receiveShadow = true;
    tagSliceRole(floor, "floor");
    roomGroup.add(floor);

    if (shape === "box" && showOutlineLines()) {
      const floorEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(floorGeometry),
        makeLineMaterial(1)
      );
      floorEdges.position.copy(floor.position);
      floorEdges.rotation.copy(floor.rotation);
      tagSliceRole(floorEdges, "floor");
      roomGroup.add(floorEdges);
    }
  }

  if (hasFloor && showGridLines()) {
    const grid = new THREE.Group();
    const gridWidth = shape === "sphere" ? sphereRadius() * 2 : width;
    const gridDepth = shape === "sphere" ? sphereRadius() * 2 : depth;
    const gridY = shape === "sphere" ? sphereFloorY + 0.015 : 0.015;
    const maxGridSegments = clamp(Math.round(Number(state.display.gridSegments) || 10), 2, 40);
    const maxGridDimension = Math.max(gridWidth, gridDepth, 0.001);
    const segmentsX = shape === "sphere"
      ? maxGridSegments
      : clamp(Math.round((gridWidth / maxGridDimension) * maxGridSegments), 1, 40);
    const segmentsZ = shape === "sphere"
      ? maxGridSegments
      : clamp(Math.round((gridDepth / maxGridDimension) * maxGridSegments), 1, 40);
    for (let xIndex = 0; xIndex <= segmentsX; xIndex += 1) {
      const x = -gridWidth / 2 + (gridWidth * xIndex) / segmentsX;
      const zHalf = shape === "sphere" ? Math.sqrt(Math.max(0, sphereRadius() ** 2 - x ** 2)) : gridDepth / 2;
      const geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, gridY, -zHalf),
        new THREE.Vector3(x, gridY, zHalf),
      ]);
      grid.add(new THREE.Line(geometry, gridMaterial));
    }
    for (let zIndex = 0; zIndex <= segmentsZ; zIndex += 1) {
      const z = -gridDepth / 2 + (gridDepth * zIndex) / segmentsZ;
      const xHalf = shape === "sphere" ? Math.sqrt(Math.max(0, sphereRadius() ** 2 - z ** 2)) : gridWidth / 2;
      const geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-xHalf, gridY, z),
        new THREE.Vector3(xHalf, gridY, z),
      ]);
      grid.add(new THREE.Line(geometry, gridMaterial));
    }
    tagSliceRole(grid, "floor");
    roomGroup.add(grid);
  }

  if (shape === "box") {
    const wallBottomY = floorClosed ? -floorShellSize : 0;
    const wallCenterY = wallBottomY + height / 2;
    const wallLayouts = boxWallSurfaceLayouts(width, depth, wallVisualThickness, floorClosed);
    const wallSpecs = [
      {
        surface: "back",
        axis: "x",
        span: wallLayouts.back.span,
        height,
        thickness: wallVisualThickness,
        position: new THREE.Vector3(wallLayouts.back.x, wallCenterY, wallLayouts.back.z),
        color: 0xf1f1f1,
      },
      {
        surface: "front",
        axis: "x",
        span: wallLayouts.front.span,
        height,
        thickness: wallVisualThickness,
        position: new THREE.Vector3(wallLayouts.front.x, wallCenterY, wallLayouts.front.z),
        color: 0xf7f7f7,
      },
      {
        surface: "left",
        axis: "z",
        span: wallLayouts.left.span,
        height,
        thickness: wallVisualThickness,
        position: new THREE.Vector3(wallLayouts.left.x, wallCenterY, wallLayouts.left.z),
        color: 0xe8e8e8,
      },
      {
        surface: "right",
        axis: "z",
        span: wallLayouts.right.span,
        height,
        thickness: wallVisualThickness,
        position: new THREE.Vector3(wallLayouts.right.x, wallCenterY, wallLayouts.right.z),
        color: 0xf3f3f3,
      },
    ];

    wallSpecs.forEach((spec) => {
      if (isBoxWallRemoved(spec.surface)) {
        addMissingWallAddZone(roomGroup, spec);
        return;
      }
      addWallWithOpenings(roomGroup, spec);
    });

    if (state.room.ceilingEnabled) {
      const ceilingLayout = activeBoxCeilingLayout(width, depth, wallShellSize, floorClosed);
      addWallWithOpenings(roomGroup, {
        surface: "ceiling",
        axis: "y",
        span: ceilingLayout.width,
        height: ceilingLayout.depth,
        thickness: floorVisualThickness,
        position: new THREE.Vector3(
          ceilingLayout.centerX,
          wallBottomY + height + (floorShellSize <= 0 ? 0 : floorVisualThickness / 2),
          ceilingLayout.centerZ
        ),
        color: 0xf4f4f4,
      });
    }
    addBoxChamfers(
      roomGroup,
      wallBottomY,
      wallBottomY + height + (state.room.ceilingEnabled ? floorVisualThickness : 0)
    );
    addBoxWindowOpenings();
    addSliceEndCap(roomGroup);
    state.room.placingOpening = false;
    rebuildEnvironmentDome();
    updateOpeningUi();
    applySliceClipping();
    return;
  }

  const radius = sphereRadius();
  const shellGeometry = createSphereShellGeometry(radius);
  const glassBlur = clamp(Number(state.room.glassBlur) || 0, 0, 1);
  const shellMaterial =
    sphereMaterial === "glass"
      ? new THREE.MeshPhysicalMaterial({
          attenuationColor: 0xe8fbff,
          attenuationDistance: Math.max(2, radius * 0.8),
          color: state.display.wireframe ? 0xffffff : 0xffffff,
          envMap: state.environment.reflectionTexture || state.environment.texture || null,
          envMapIntensity: lerp(1.75, 0.9, glassBlur),
          ior: 1.42,
          metalness: 0,
          opacity: state.display.wireframe ? 0.08 : lerp(0.18, 0.48, glassBlur),
          roughness: state.display.wireframe ? 0 : lerp(0.02, 0.86, glassBlur),
          side: THREE.DoubleSide,
          thickness: Math.max(0.02, sphereThickness || 0.05),
          depthWrite: false,
          transparent: true,
          transmission: lerp(0.88, 0.22, glassBlur),
          wireframe: false,
        })
      : new THREE.MeshStandardMaterial({
          color: state.display.wireframe ? 0xffffff : 0xf4f4f4,
          opacity: state.display.wireframe ? 0.08 : 0.32,
          roughness: 0.9,
          side: THREE.DoubleSide,
          depthWrite: false,
          transparent: true,
          wireframe: false,
        });
  shellMaterial.shadowSide = THREE.DoubleSide;

  const shell = new THREE.Mesh(shellGeometry, shellMaterial);
  shell.position.y = radius;
  shell.castShadow = sphereMaterial === "wall";
  shell.receiveShadow = true;
  roomGroup.add(shell);

  if (state.display.wireframe && showSceneLines()) {
    roomGroup.add(makeSphereGuide(radius, 0.88));
  } else if (!state.display.wireframe && showSceneLines()) {
    roomGroup.add(makeSpherePreviewOutline(radius + Math.max(0, sphereThickness), 0.74));
  }

  if (sphereThickness > 0) {
    const outerGeometry = createSphereShellGeometry(radius + sphereThickness, state.room.openings, radius);
    const outerMaterial =
      sphereMaterial === "glass"
        ? new THREE.MeshPhysicalMaterial({
            attenuationColor: 0xe8fbff,
            attenuationDistance: Math.max(2, radius * 0.8),
            color: state.display.wireframe ? 0xffffff : 0xffffff,
            envMap: state.environment.reflectionTexture || state.environment.texture || null,
            envMapIntensity: lerp(1.38, 0.72, glassBlur),
            ior: 1.42,
            metalness: 0,
            opacity: state.display.wireframe ? 0.04 : 0.12,
            roughness: state.display.wireframe ? 0 : lerp(0.03, 0.88, glassBlur),
            side: THREE.DoubleSide,
            thickness: Math.max(0.02, sphereThickness || 0.05),
            depthWrite: false,
            transparent: true,
            transmission: lerp(0.82, 0.18, glassBlur),
            wireframe: false,
          })
        : new THREE.MeshStandardMaterial({
            color: state.display.wireframe ? 0xffffff : 0xdadada,
            opacity: state.display.wireframe ? 0.04 : 0.16,
            roughness: 0.94,
            side: THREE.DoubleSide,
            depthWrite: false,
            transparent: true,
            wireframe: false,
          });
    outerMaterial.shadowSide = THREE.DoubleSide;
    const outerShell = new THREE.Mesh(
      outerGeometry,
      outerMaterial
    );
    outerShell.position.copy(shell.position);
    outerShell.castShadow = sphereMaterial === "wall";
    outerShell.receiveShadow = true;
    roomGroup.add(outerShell);
  }

  addSphereOpenings();
  addSliceEndCap(roomGroup);
  rebuildEnvironmentDome();
  updateOpeningUi();
  applySliceClipping();
}

function addBoxPart(target, object, size, position, color, roughness = 0.6) {
  const geometry = new THREE.BoxGeometry(size.x, size.y, size.z);
  const mesh = new THREE.Mesh(geometry, makeMaterial(color, roughness));
  mesh.position.set(position.x, position.y, position.z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.id = object.id;

  target.add(mesh);
  if (showSceneLines()) {
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      makeLineMaterial(object.id === state.selectedId ? 1 : 0.72)
    );
    edges.position.copy(mesh.position);
    edges.userData.id = object.id;
    target.add(edges);
  }
}

function makePrimitiveModel(object) {
  const model = new THREE.Group();
  addBoxPart(
    model,
    object,
    new THREE.Vector3(object.width, object.height, object.depth),
    new THREE.Vector3(0, object.height / 2, 0),
    object.kind === "panel" ? 0xf2f2f2 : 0xffffff,
    0.58
  );
  return model;
}

function makeTableModel(object) {
  const model = new THREE.Group();
  const topHeight = clamp(object.height * 0.16, 0.12, 0.28);
  const legHeight = Math.max(0.2, object.height - topHeight);
  const legWidth = clamp(Math.min(object.width, object.depth) * 0.08, 0.08, 0.18);
  const insetX = object.width / 2 - legWidth * 1.6;
  const insetZ = object.depth / 2 - legWidth * 1.6;

  addBoxPart(
    model,
    object,
    new THREE.Vector3(object.width, topHeight, object.depth),
    new THREE.Vector3(0, legHeight + topHeight / 2, 0),
    0xffffff,
    0.52
  );

  [-1, 1].forEach((xSide) => {
    [-1, 1].forEach((zSide) => {
      addBoxPart(
        model,
        object,
        new THREE.Vector3(legWidth, legHeight, legWidth),
        new THREE.Vector3(xSide * insetX, legHeight / 2, zSide * insetZ),
        0xe9e9e9,
        0.62
      );
    });
  });

  return model;
}

function makeChairModel(object) {
  const model = new THREE.Group();
  const seatHeight = object.height * 0.42;
  const seatThickness = clamp(object.height * 0.09, 0.1, 0.2);
  const legHeight = Math.max(0.18, seatHeight - seatThickness / 2);
  const legWidth = clamp(Math.min(object.width, object.depth) * 0.09, 0.06, 0.14);
  const backThickness = clamp(object.depth * 0.11, 0.08, 0.18);
  const backHeight = Math.max(0.28, object.height - seatHeight);
  const insetX = object.width / 2 - legWidth * 1.45;
  const insetZ = object.depth / 2 - legWidth * 1.45;

  addBoxPart(
    model,
    object,
    new THREE.Vector3(object.width, seatThickness, object.depth),
    new THREE.Vector3(0, legHeight + seatThickness / 2, 0),
    0xffffff,
    0.54
  );
  addBoxPart(
    model,
    object,
    new THREE.Vector3(object.width, backHeight, backThickness),
    new THREE.Vector3(0, seatHeight + backHeight / 2, -object.depth / 2 + backThickness / 2),
    0xf0f0f0,
    0.66
  );

  [-1, 1].forEach((xSide) => {
    [-1, 1].forEach((zSide) => {
      addBoxPart(
        model,
        object,
        new THREE.Vector3(legWidth, legHeight, legWidth),
        new THREE.Vector3(xSide * insetX, legHeight / 2, zSide * insetZ),
        0xe5e5e5,
        0.62
      );
    });
  });

  return model;
}

function makeObjectModel(object) {
  if (object.kind === "chair") {
    return makeChairModel(object);
  }
  if (object.kind === "table") {
    return makeTableModel(object);
  }
  return makePrimitiveModel(object);
}

function makeObjectMesh(object) {
  const model = makeObjectModel(object);
  model.userData.id = object.id;
  model.traverse((child) => {
    child.userData.id = object.id;
  });

  if (state.room.shape === "sphere" && state.room.sphereFloorEnabled === false) {
    const placement = sphereObjectSurfacePlacement(object);
    model.quaternion.copy(placement.quaternion);
    model.position.copy(placement.base);
  } else {
    model.rotation.copy(objectRotation(object));
    const bounds = new THREE.Box3().setFromObject(model);
    model.position.set(object.x, objectFloorY() - bounds.min.y, object.z);
  }

  const group = new THREE.Group();
  group.add(model);
  group.userData.id = object.id;
  group.userData.mesh = model;
  return group;
}

function rebuildObjects() {
  clearGroup(objectGroup);
  state.objects.forEach((object) => objectGroup.add(makeObjectMesh(object)));
  updateSelectedBox();
  applySliceClipping();
  state.needsRender = true;
}

function updateSelectedBox() {
  selectedBox.visible = false;
}

function fitCameraToRoom() {
  const radius =
    state.room.shape === "sphere"
      ? state.room.sphereRadius * 3.1
      : Math.max(state.room.width, state.room.depth, state.room.height) * 1.65;
  state.camera.target.set(
    0,
    state.room.shape === "sphere" ? state.room.sphereRadius : Math.max(1.5, state.room.height * 0.35),
    0
  );
  state.camera.radius = clamp(radius, 6, 42);
  state.camera.azimuth = -Math.PI * 0.74;
  state.camera.elevation = 0.46;
  state.camera.viewPreset = null;
  state.viewScale = 1;
  updateCameraUi();
  state.needsRender = true;
}

function panCamera(deltaX, deltaY) {
  clearCameraViewPreset();
  const forward = camera.getWorldDirection(new THREE.Vector3()).normalize();
  const right = new THREE.Vector3().crossVectors(forward, camera.up).normalize();
  const up = new THREE.Vector3().crossVectors(right, forward).normalize();
  const scale = state.camera.radius * state.viewScale * 0.0018 * state.camera.panSpeed;
  state.camera.target
    .addScaledVector(right, -deltaX * scale)
    .addScaledVector(up, deltaY * scale);
  state.needsRender = true;
}

function isTextInputTarget(target) {
  return Boolean(target?.closest?.("input, textarea, select, [contenteditable='true']"));
}

function moveCameraLocal(key, speedMultiplier = 1) {
  clearCameraViewPreset();
  updateCamera();
  const forward = camera.getWorldDirection(new THREE.Vector3());
  forward.y = 0;
  if (forward.lengthSq() < 0.0001) {
    forward.set(0, 0, -1);
  } else {
    forward.normalize();
  }
  const right = new THREE.Vector3().crossVectors(forward, camera.up).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const amount = state.camera.radius * 0.055 * speedMultiplier;

  if (key === "w") {
    state.camera.target.addScaledVector(forward, amount);
  } else if (key === "s") {
    state.camera.target.addScaledVector(forward, -amount);
  } else if (key === "a") {
    state.camera.target.addScaledVector(right, -amount);
  } else if (key === "d") {
    state.camera.target.addScaledVector(right, amount);
  } else if (key === "q") {
    state.camera.target.addScaledVector(up, -amount);
  } else if (key === "e") {
    state.camera.target.addScaledVector(up, amount);
  }
  state.needsRender = true;
}

function handleSceneKeydown(event) {
  if (isTextInputTarget(event.target)) {
    return;
  }
  const key = event.key.toLowerCase();
  const speed = event.shiftKey ? 2.4 : 1;
  if (["w", "a", "s", "d", "q", "e"].includes(key)) {
    event.preventDefault();
    moveCameraLocal(key, speed);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    clearCameraViewPreset();
    state.camera.azimuth += 0.08 * speed;
    state.needsRender = true;
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    clearCameraViewPreset();
    state.camera.azimuth -= 0.08 * speed;
    state.needsRender = true;
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    clearCameraViewPreset();
    state.camera.elevation = clamp(state.camera.elevation + 0.06 * speed, -0.12, 1.18);
    state.needsRender = true;
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    clearCameraViewPreset();
    state.camera.elevation = clamp(state.camera.elevation - 0.06 * speed, -0.12, 1.18);
    state.needsRender = true;
  } else if (key === "+" || key === "=") {
    event.preventDefault();
    clearCameraViewPreset();
    state.camera.radius = clamp(state.camera.radius - 0.8 * speed, state.camera.orthographic ? 0.3 : 3, 80);
    state.needsRender = true;
  } else if (key === "-" || key === "_") {
    event.preventDefault();
    clearCameraViewPreset();
    state.camera.radius = clamp(state.camera.radius + 0.8 * speed, 3, 80);
    state.needsRender = true;
  } else if (key === "f") {
    event.preventDefault();
    fitCameraToRoom();
  } else if (key === "escape") {
    state.room.placingWindow = false;
    state.room.pendingWindow = null;
    state.room.draftWindow = null;
    state.room.draftOpening = null;
    state.room.selectedSurface = null;
    state.room.selectedMissingSurface = null;
    state.room.hoverMissingSurface = null;
    state.room.placingOpening = false;
    state.room.openingDragActive = false;
    hideWallWindowPopover();
    document.querySelector(".app-shell")?.classList.remove("placing-window", "placing-opening");
    makeRoom();
  }
}

function resizeRenderer() {
  const rect = viewerCanvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.floor(rect.width));
  const height = Math.max(1, Math.floor(rect.height));
  const drawingWidth = Math.floor(width * dpr);
  const drawingHeight = Math.floor(height * dpr);

  if (canvas.width !== drawingWidth || canvas.height !== drawingHeight) {
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    if (backgroundCanvas) {
      backgroundCanvas.width = drawingWidth;
      backgroundCanvas.height = drawingHeight;
      applySceneBackground();
    }
    if (bloomCanvas) {
      bloomCanvas.width = drawingWidth;
      bloomCanvas.height = drawingHeight;
    }
    updateCameraProjection(width, height);
    state.needsRender = true;
  }
}

function syncActiveCamera() {
  camera = state.camera.orthographic ? orthographicCamera : perspectiveCamera;
}

function updateCameraProjection(width, height) {
  const aspect = width / Math.max(1, height);
  perspectiveCamera.aspect = aspect;
  perspectiveCamera.updateProjectionMatrix();

  const orthoHeight = Math.max(1, state.camera.radius * state.viewScale * 1.05);
  const orthoWidth = orthoHeight * aspect;
  orthographicCamera.left = -orthoWidth / 2;
  orthographicCamera.right = orthoWidth / 2;
  orthographicCamera.top = orthoHeight / 2;
  orthographicCamera.bottom = -orthoHeight / 2;
  orthographicCamera.updateProjectionMatrix();
}

function updateCamera(width = null, height = null) {
  syncActiveCamera();
  const cameraDistance = state.camera.orthographic
    ? Math.max(160, state.camera.radius * state.viewScale)
    : state.camera.radius * state.viewScale;
  const horizontal = Math.cos(state.camera.elevation) * cameraDistance;
  const position = new THREE.Vector3(
    state.camera.target.x + Math.cos(state.camera.azimuth) * horizontal,
    state.camera.target.y + Math.sin(state.camera.elevation) * cameraDistance,
    state.camera.target.z + Math.sin(state.camera.azimuth) * horizontal
  );
  [perspectiveCamera, orthographicCamera].forEach((sceneCamera) => {
    sceneCamera.position.copy(position);
    sceneCamera.lookAt(state.camera.target);
  });
  if (width === null || height === null) {
    const rect = viewerCanvas.getBoundingClientRect();
    updateCameraProjection(Math.max(1, rect.width), Math.max(1, rect.height));
  } else {
    updateCameraProjection(width, height);
  }
}

function updatePreviewOutlineBillboards() {
  roomGroup.traverse((child) => {
    if (child.userData.previewSphereOutline) {
      child.quaternion.copy(camera.quaternion);
    }
  });
}

function renderScene() {
  resizeRenderer();
  updateCamera();
  updatePreviewOutlineBillboards();
  environmentGroup.position.copy(camera.position);
  renderer.render(scene, camera);
  renderBloomOverlay();
  state.needsRender = false;
}

function renderBloomOverlay() {
  if (!bloomCanvas || !bloomContext) {
    return;
  }
  const strength = clamp(state.lighting.bloom, 0, 3);
  bloomContext.clearRect(0, 0, bloomCanvas.width, bloomCanvas.height);
  if (strength <= 0) {
    return;
  }
  const blur = 4 + strength * 9;
  bloomContext.save();
  bloomContext.globalCompositeOperation = "lighter";
  bloomContext.globalAlpha = clamp(0.12 + strength * 0.16, 0, 0.68);
  bloomContext.filter = `blur(${blur}px) brightness(${1.1 + strength * 0.55})`;
  bloomContext.drawImage(renderer.domElement, 0, 0, bloomCanvas.width, bloomCanvas.height);
  bloomContext.restore();
}

function renderObjectList() {
  const assetLayerPanel = $(".asset-layer-panel");
  if (assetLayerPanel) {
    assetLayerPanel.hidden = state.objects.length === 0;
  }
  controls.objectList.innerHTML = "";

  state.objects.forEach((object) => {
    const item = document.createElement("div");
    item.className = `object-item${object.id === state.selectedId ? " selected" : ""}`;
    item.innerHTML = `<span>${object.name}</span>`;
    item.addEventListener("click", () => {
      state.selectedId = state.selectedId === object.id ? null : object.id;
      syncControlsFromObject();
      renderObjectList();
      rebuildObjects();
    });

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "REMOVE";
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      state.objects = state.objects.filter((itemObject) => itemObject.id !== object.id);
      if (state.selectedId === object.id) {
        state.selectedId = null;
      }
      syncControlsFromObject();
      renderObjectList();
      rebuildObjects();
    });

    item.append(button);
    controls.objectList.append(item);
  });
}

function syncControlsFromObject() {
  const object = selectedObject();
  const disabled = !object;
  const sphereSurfaceMode = state.room.shape === "sphere" && state.room.sphereFloorEnabled === false;
  updateObjectPositionControlRanges(object);
  if (controls.posYRow) {
    controls.posYRow.hidden = !sphereSurfaceMode;
  }
  [
    controls.sizeX,
    controls.sizeY,
    controls.sizeZ,
    controls.posX,
    controls.yaw,
    controls.pitch,
    controls.roll,
    controls.groundSnap,
  ].forEach((control) => {
    control.disabled = disabled;
  });
  controls.posY.disabled = disabled || !sphereSurfaceMode;
  controls.posZ.disabled = disabled;

  if (!object) {
    updateOutputs();
    return;
  }

  controls.sizeX.value = object.width;
  controls.sizeY.value = object.height;
  controls.sizeZ.value = object.depth;
  controls.posX.value = object.x;
  controls.posY.value = object.y ?? 0;
  controls.posZ.value = object.z;
  controls.yaw.value = normalizeAngle(object.yaw);
  controls.pitch.value = object.pitch;
  controls.roll.value = object.roll;
  controls.groundSnap.checked = object.groundSnap;
  updateOutputs();
}

function setRangeControlBounds(control, min, max, step = 0.05) {
  control.min = formatValue(min, 2);
  control.max = formatValue(max, 2);
  control.step = String(step);
}

function updateObjectPositionControlRanges(object = selectedObject()) {
  if (state.room.shape === "sphere" && state.room.sphereFloorEnabled === false) {
    const radius = sphereRadius();
    const range = radius * 2;
    const sphereStep = clamp(spherePrecisionStep(), 0.005, 0.05);
    setRangeControlBounds(controls.posX, -range, range, sphereStep);
    setRangeControlBounds(controls.posY, -radius, radius * 3, sphereStep);
    setRangeControlBounds(controls.posZ, -range, range, sphereStep);
  } else if (state.room.shape === "sphere") {
    const radius = sphereRadius();
    const sphereStep = clamp(spherePrecisionStep(), 0.005, 0.05);
    setRangeControlBounds(controls.posX, -radius, radius, sphereStep);
    setRangeControlBounds(controls.posY, 0, 0, 0.05);
    setRangeControlBounds(controls.posZ, -radius, radius, sphereStep);
  } else {
    setRangeControlBounds(controls.posX, -state.room.width / 2, state.room.width / 2, 0.05);
    setRangeControlBounds(controls.posY, 0, 0, 0.05);
    setRangeControlBounds(controls.posZ, -state.room.depth / 2, state.room.depth / 2, 0.05);
  }

  if (!object) {
    return;
  }
  controls.posX.min = formatValue(Math.min(Number(controls.posX.min), object.x), 2);
  controls.posX.max = formatValue(Math.max(Number(controls.posX.max), object.x), 2);
  controls.posY.min = formatValue(Math.min(Number(controls.posY.min), object.y ?? 0), 2);
  controls.posY.max = formatValue(Math.max(Number(controls.posY.max), object.y ?? 0), 2);
  controls.posZ.min = formatValue(Math.min(Number(controls.posZ.min), object.z), 2);
  controls.posZ.max = formatValue(Math.max(Number(controls.posZ.max), object.z), 2);
}

function updateOutputs() {
  const object = selectedObject();

  controls.sizeXOut.value = Number(controls.sizeX.value).toFixed(1);
  controls.sizeYOut.value = Number(controls.sizeY.value).toFixed(1);
  controls.sizeZOut.value = Number(controls.sizeZ.value).toFixed(1);
  controls.posXOut.value = Number(controls.posX.value).toFixed(2).replace(/\.00$/, "");
  controls.posYOut.value = Number(controls.posY.value).toFixed(2).replace(/\.00$/, "");
  controls.posZOut.value = Number(controls.posZ.value).toFixed(2).replace(/\.00$/, "");

  if (object) {
    controls.yawOut.value = String(normalizeAngle(object.yaw));
    controls.pitchOut.value = String(object.pitch);
    controls.rollOut.value = String(object.roll);
  }
}

function updateSelectedFromControls() {
  const object = selectedObject();
  if (!object) {
    return;
  }

  object.width = Number(controls.sizeX.value);
  object.height = Number(controls.sizeY.value);
  object.depth = Number(controls.sizeZ.value);

  object.x = Number(controls.posX.value);
  object.y = state.room.shape === "sphere" && state.room.sphereFloorEnabled === false
    ? Number(controls.posY.value)
    : 0;
  object.z = Number(controls.posZ.value);
  clampObjectToRoom(object);

  object.yaw = normalizeAngle(Number(controls.yaw.value));
  object.pitch = Number(controls.pitch.value);
  object.roll = Number(controls.roll.value);
  object.groundSnap = controls.groundSnap.checked;
  applyGroundSnap(object);

  controls.posX.value = object.x;
  controls.posY.value = object.y ?? 0;
  controls.posZ.value = object.z;
  controls.pitch.value = object.pitch;
  controls.roll.value = object.roll;
  updateOutputs();
  rebuildObjects();
}

function readRoomControls() {
  if (state.room.shape === "sphere") {
    state.room.sphereRadius = clamp(readNumber(controls.sphereRadius, 5), 2, 20);
    state.room.sphereThickness = clamp(readNumber(controls.sphereThickness, 0.25), 0, 1.2);
    state.room.sphereSegments = clamp(Math.round(readNumber(controls.sphereSegments, 256) / 16) * 16, 64, 1536);
    state.room.sphereFloorEnabled = controls.sphereFloorEnabled ? controls.sphereFloorEnabled.checked : true;
    state.room.sphereFloorShell = clamp(
      readNumber(controls.sphereFloorShell, state.room.sphereFloorShell ?? 0.25),
      0,
      state.room.sphereRadius
    );
    state.room.glassBlur = clamp(readNumber(controls.glassBlur, 0.32), 0, 1);
    state.room.width = state.room.sphereRadius * 2;
    state.room.depth = state.room.sphereRadius * 2;
    state.room.height = state.room.sphereRadius * 2;
  } else {
    state.room.width = clamp(readNumber(controls.roomWidth, 10), 0.1, 100);
    state.room.depth = clamp(readNumber(controls.roomDepth, 8), 0.1, 100);
    state.room.boxShell = clamp(readNumber(controls.boxShell, 0.25), 0, 1.2);
    state.room.height = clamp(readNumber(controls.wallHeight, 4.2), 0.1, 100);
    state.room.wallShell = clamp(readNumber(controls.wallShell, 0.25), 0, 1.2);
    state.room.chamferEnabled = controls.boxChamferEnabled.checked;
    state.room.chamferAmount = clamp(readNumber(controls.boxChamferAmount, 0.35), 0, Math.max(0, Math.min(state.room.width, state.room.depth) / 2 - 0.02));
    state.room.chamferSegments = clamp(Math.round(readNumber(controls.boxChamferSegments, 8)), 1, 32);
    state.room.chamferOverrides ??= {};
    state.room.floorChamferEnabled = controls.boxFloorChamferEnabled.checked;
    state.room.floorClosed = controls.floorClosed.checked;
    const outerCeiling = boxCeilingOuterSize();
    const lockCeilingToWalls = removedBoxWalls().length > 0;
    state.room.ceilingWidth = clamp(
      Math.max(lockCeilingToWalls ? outerCeiling.width : readNumber(controls.ceilingWidth, outerCeiling.width), outerCeiling.width),
      outerCeiling.width,
      28
    );
    state.room.ceilingDepth = clamp(
      Math.max(lockCeilingToWalls ? outerCeiling.depth : readNumber(controls.ceilingDepth, outerCeiling.depth), outerCeiling.depth),
      outerCeiling.depth,
      28
    );
  }

  if (state.room.shape === "sphere") {
    controls.sphereRadius.value = state.room.sphereRadius;
    controls.sphereThickness.value = state.room.sphereThickness;
    controls.sphereSegments.value = state.room.sphereSegments;
    if (controls.sphereFloorEnabled) {
      controls.sphereFloorEnabled.checked = state.room.sphereFloorEnabled !== false;
    }
    controls.sphereFloorShell.max = String(state.room.sphereRadius);
    controls.sphereFloorShell.value = state.room.sphereFloorShell;
    controls.glassBlur.value = state.room.glassBlur;
  } else {
    writeControlValue(controls.roomWidth, state.room.width);
    writeControlValue(controls.roomDepth, state.room.depth);
    controls.boxShell.value = state.room.boxShell;
    writeControlValue(controls.wallHeight, state.room.height);
    controls.wallShell.value = state.room.wallShell;
    controls.boxChamferEnabled.checked = state.room.chamferEnabled;
    controls.boxChamferAmount.max = String(Math.max(0, Math.min(state.room.width, state.room.depth) / 2 - 0.02));
    controls.boxChamferAmount.value = state.room.chamferAmount;
    controls.boxChamferSegments.value = state.room.chamferSegments;
    controls.boxFloorChamferEnabled.checked = state.room.floorChamferEnabled;
    controls.floorClosed.checked = state.room.floorClosed;
    const outerCeiling = boxCeilingOuterSize();
    controls.ceilingWidth.min = String(outerCeiling.width);
    controls.ceilingDepth.min = String(outerCeiling.depth);
    controls.ceilingWidth.value = state.room.ceilingWidth;
    controls.ceilingDepth.value = state.room.ceilingDepth;
  }

  updateObjectPositionControlRanges();
  if (controls.posYRow) {
    controls.posYRow.hidden = !(state.room.shape === "sphere" && state.room.sphereFloorEnabled === false);
  }

  state.objects.forEach((object) => {
    object.y ??= 0;
    clampObjectToRoom(object);
  });

  state.camera.target.set(
    0,
    state.room.shape === "sphere" ? state.room.sphereRadius : Math.max(1.5, state.room.height * 0.35),
    0
  );
}

function updateRoomFromControls() {
  readRoomControls();
  state.sceneStarted = true;
  makeRoom();
  updateRoomUi();
  syncControlsFromObject();
  rebuildObjects();
  updateSlicePlane();
}

function startScene() {
  readRoomControls();
  state.sceneStarted = true;
  state.display.wireframe = false;
  state.room.placingOpening = false;
  state.room.openingDragActive = false;
  makeRoom();
  syncControlsFromObject();
  renderObjectList();
  rebuildObjects();
  updateSlicePlane();
  updateRoomUi();
  updateSceneAvailability();
  state.needsRender = true;
}

function showWireframeScene() {
  readRoomControls();
  state.sceneStarted = true;
  state.display.wireframe = true;
  makeRoom();
  syncControlsFromObject();
  renderObjectList();
  rebuildObjects();
  updateSlicePlane();
  updateRoomUi();
  updateSceneAvailability();
  state.needsRender = true;
}

function resetScene() {
  state.sceneStarted = true;
  state.objects = [];
  state.selectedId = null;
  state.nextId = 1;
  state.framePreset = null;
  state.display.wireframe = true;
  state.display.edgeLines = true;
  state.display.windowCutLines = true;
  state.display.gridVisible = true;
  state.display.gridSegments = 10;
  state.room.shape = "box";
  state.room.sphereFloorEnabled = true;
  state.room.sphereFloorShell = 0.25;
  state.room.chamferOverrides = {};
  state.room.openings = [];
  state.room.boxOpenings = [];
  state.room.removedWalls = [];
  state.room.chamferOverrides = {};
  state.room.selectedBoxOpeningId = null;
  state.room.nextBoxOpeningId = 1;
  state.room.hoverSurface = null;
  state.room.hoverMissingSurface = null;
  state.room.selectedSurface = null;
  state.room.selectedMissingSurface = null;
  state.room.selectedSliceCap = false;
  state.room.selectedSliceCapOpeningId = null;
  state.room.hoverSliceCap = false;
  state.room.selectedChamferId = null;
  state.room.hoverChamferId = null;
  state.room.placingWindow = false;
  state.room.placingSliceCapPatch = false;
  state.room.pendingWindow = null;
  state.room.draftWindow = null;
  state.room.draftOpening = null;
  hideWallWindowPopover();
  document.querySelector(".app-shell")?.classList.remove("placing-window", "placing-opening");
  state.room.selectedOpeningId = null;
  state.room.nextOpeningId = 1;
  state.room.placingOpening = false;
  state.room.openingDragActive = false;
  state.slice.capOpenings = [];
  state.slice.nextCapOpeningId = 1;
  state.slice.draftCapOpening = null;
  state.slice.pendingCapOpening = null;
  state.room.pointerSphereDirection = null;
  state.room.pointerSphereOpeningId = null;
  clearGroup(objectGroup);
  selectedBox.visible = false;
  readRoomControls();
  fitCameraToRoom();
  makeRoom();
  syncControlsFromObject();
  renderObjectList();
  updateRoomUi();
  updateSceneAvailability();
  applyFrameLayout();
  updateSlicePlane();
  state.needsRender = true;
}

function clearSceneForRoomShapeChange() {
  state.objects = [];
  state.selectedId = null;
  state.nextId = 1;
  state.room.openings = [];
  state.room.boxOpenings = [];
  state.room.removedWalls = [];
  state.room.selectedBoxOpeningId = null;
  state.room.selectedOpeningId = null;
  state.room.nextBoxOpeningId = 1;
  state.room.nextOpeningId = 1;
  state.room.hoverSurface = null;
  state.room.hoverMissingSurface = null;
  state.room.selectedSurface = null;
  state.room.selectedMissingSurface = null;
  state.room.placingWindow = false;
  state.room.placingOpening = false;
  state.room.openingDragActive = false;
  state.room.pendingWindow = null;
  state.room.draftWindow = null;
  state.room.draftOpening = null;
  state.room.pointerWallHit = null;
  state.room.pointerMissingWallHit = null;
  state.room.pointerSliceCapHit = null;
  state.room.pointerChamferHit = null;
  state.room.pointerOpeningId = null;
  state.room.pointerSliceCapOpeningId = null;
  state.room.pointerSphereDirection = null;
  state.room.pointerSphereOpeningId = null;
  state.room.hoverSliceCap = false;
  state.room.selectedSliceCap = false;
  state.room.selectedSliceCapOpeningId = null;
  state.room.hoverChamferId = null;
  state.room.selectedChamferId = null;
  state.room.placingSliceCapPatch = false;
  state.slice.capOpenings = [];
  state.slice.nextCapOpeningId = 1;
  state.slice.draftCapOpening = null;
  state.slice.pendingCapOpening = null;
  hideWallWindowPopover();
  clearGroup(objectGroup);
  selectedBox.visible = false;
  document.querySelector(".app-shell")?.classList.remove("placing-window", "placing-opening");
  renderObjectList();
}

function updateSceneAvailability() {
  controls.startScene.textContent = "PREVIEW";
  controls.addChair.disabled = false;
  controls.addTable.disabled = false;
  controls.addBlock.disabled = false;
  controls.addPanel.disabled = false;
  controls.exportPreview.disabled = false;
  controls.exportSvgLines.disabled = !state.display.wireframe;
  controls.exportFbx.disabled = false;
  controls.clearScene.disabled = false;
  controls.startScene.classList.toggle("active", !state.display.wireframe);
  controls.wireframeMode.classList.toggle("active", state.display.wireframe);
  updateSymmetryUi();
  updateCameraUi();
}

function updateSymmetryUi() {
  if (!controls.symmetryToggle) {
    return;
  }
  controls.symmetryToggle.classList.toggle("active", state.symmetry.enabled);
  controls.symmetryToggle.setAttribute("aria-pressed", String(state.symmetry.enabled));
}

function updateCameraUi() {
  if (controls.orthographicToggle) {
    controls.orthographicToggle.classList.toggle("active", state.camera.orthographic);
    controls.orthographicToggle.setAttribute("aria-pressed", String(state.camera.orthographic));
  }
  controls.cameraViewButtons.forEach((button) => {
    button.classList.toggle("active", state.camera.viewPreset === button.dataset.cameraView);
  });
}

function setOrthographicLookFromDirection(target, cameraDirection, radius = null) {
  if (!target || !cameraDirection || cameraDirection.lengthSq() < 0.0001) {
    return;
  }
  const direction = cameraDirection.clone().normalize();
  state.camera.orthographic = true;
  state.camera.viewPreset = null;
  state.camera.target.copy(target);
  state.camera.azimuth = Math.atan2(direction.z, direction.x);
  state.camera.elevation = Math.asin(clamp(direction.y, -1, 1));
  if (radius !== null) {
    state.camera.radius = clamp(radius, 4, 42);
  }
  updateCameraUi();
  state.needsRender = true;
}

function boxSurfaceLookTarget(surface, opening = null) {
  if (!surface) {
    return null;
  }
  const floorShellSize = clamp(Number.isFinite(Number(state.room.boxShell)) ? Number(state.room.boxShell) : 0.25, 0, 1.2);
  const floorVisualThickness = Math.max(0.01, floorShellSize);
  const wallBottomY = state.room.floorClosed ? -floorShellSize : 0;
  if (surface === "ceiling") {
    const ceilingLayout = activeBoxCeilingLayout();
    return new THREE.Vector3(
      opening?.x ?? ceilingLayout.centerX,
      wallBottomY + state.room.height + (floorShellSize <= 0 ? 0 : floorVisualThickness / 2),
      opening?.y ?? ceilingLayout.centerZ
    );
  }
  const layout = boxWallSurfaceLayouts()[surface];
  if (!layout) {
    return null;
  }
  const isDepthWall = surface === "left" || surface === "right";
  return new THREE.Vector3(
    isDepthWall ? layout.x : opening?.x ?? layout.x,
    opening?.y ?? wallBottomY + state.room.height / 2,
    isDepthWall ? opening?.x ?? layout.z : layout.z
  );
}

function lookAtSelectedSurface() {
  if (state.room.selectedSliceCap || state.room.selectedSliceCapOpeningId) {
    const { normal, points } = currentSliceCapPoints();
    const frame = sliceCapFrame(points, normal);
    if (!frame) {
      return;
    }
    const capOpening = getSelectedSliceCapOpening();
    const target = capOpening
      ? sliceCapOpeningWorld(capOpening, frame, normal, 0)
      : frame.center;
    const span = Math.max(frame.bounds.maxX - frame.bounds.minX, frame.bounds.maxY - frame.bounds.minY, 2);
    setOrthographicLookFromDirection(target, normal, span * 1.3);
    return;
  }

  if (state.room.shape === "sphere") {
    const opening = getSelectedOpening() || state.room.draftOpening;
    if (!opening) {
      return;
    }
    const direction = anglesToDirection(opening.lon, opening.lat).normalize();
    const radius = sphereRadius();
    const target = new THREE.Vector3(0, radius, 0).addScaledVector(direction, radius);
    setOrthographicLookFromDirection(target, direction, Math.max(5, radius * 2.2));
    return;
  }

  let surface = state.room.selectedSurface || state.room.selectedMissingSurface || null;
  let opening = null;
  if (state.room.selectedBoxOpeningId) {
    opening = state.room.boxOpenings.find((item) => item.id === state.room.selectedBoxOpeningId) || null;
    surface = opening?.surface || surface;
  }
  if (!surface) {
    return;
  }
  const target = boxSurfaceLookTarget(surface, opening);
  const direction = surfaceInwardNormal(surface);
  if (!target) {
    return;
  }
  const radius = Math.max(state.room.width, state.room.depth, state.room.height) * 1.25;
  setOrthographicLookFromDirection(target, direction, radius);
}

function applyCameraViewPreset(name) {
  const preset = CAMERA_VIEW_PRESETS[name];
  if (!preset) {
    return;
  }
  state.camera.orthographic = true;
  state.camera.viewPreset = name;
  state.camera.azimuth = degToRad(preset.azimuth);
  state.camera.elevation = clamp(degToRad(preset.elevation), -0.12, 1.25);
  updateCameraUi();
  state.needsRender = true;
}

function clearCameraViewPreset() {
  if (!state.camera.viewPreset) {
    return;
  }
  state.camera.viewPreset = null;
  updateCameraUi();
}

function flipSelected(axis, amount) {
  const object = selectedObject();
  if (!object) {
    return;
  }

  if (axis === "pitch") {
    object.pitch += amount;
  } else {
    object.roll += amount;
  }

  applyGroundSnap(object);
  syncControlsFromObject();
  rebuildObjects();
}

function drawPreviewBackground(context, width, height) {
  const { background } = state;

  if (background.gradient.enabled) {
    const gradient = context.createLinearGradient(
      background.gradient.startX * width,
      background.gradient.startY * height,
      background.gradient.endX * width,
      background.gradient.endY * height
    );
    [...background.gradient.stops]
      .sort((left, right) => left.position - right.position)
      .forEach((stop) => gradient.addColorStop(stop.position, gradientStopToCss(stop)));
    context.fillStyle = gradient;
  } else {
    context.fillStyle = background.color;
  }
  context.fillRect(0, 0, width, height);

}

function updateBackgroundUi() {
  const { background } = state;
  const backgroundStyle = background.gradient.enabled
    ? buildGradientCss(background.gradient)
    : background.color;
  viewerStage.style.background = "var(--paper)";
  viewerCanvas.style.background = "transparent";
  canvas.style.background = "transparent";
  if (backgroundCanvas) {
    backgroundCanvas.style.background = backgroundStyle;
  }
  applySceneBackground();
  controls.gradientStrip.style.background = buildGradientCss({
    ...background.gradient,
    enabled: true,
  });
  controls.backgroundColor.value = background.color;
  controls.gradientToggle.textContent = background.gradient.enabled ? "grad on" : "grad off";
  controls.gradientToggle.classList.toggle("active", background.gradient.enabled);
  controls.gradientEdit.classList.toggle("active", background.editGradient);

  $$("[data-bg-preset]").forEach((button) => {
    button.classList.toggle("active", button.dataset.bgPreset === background.color);
  });

  renderGradientOverlay();
  state.needsRender = true;
}

function closeGradientEditor() {
  if (!state.background.editGradient && !state.background.selectedStopId) {
    return;
  }
  state.background.editGradient = false;
  state.background.selectedStopId = null;
  state.gradientDrag = null;
  updateBackgroundUi();
}

function readLightingControls() {
  state.environment.rotation = normalizeAngle(Number(controls.domeRotation.value) || 0);
  state.lighting.sunYaw = normalizeAngle(Number(controls.sunYaw.value) || 0);
  state.lighting.sunPitch = clamp(Number(controls.sunPitch.value) || 52, 5, 88);
  state.lighting.sunIntensity = clamp(Number(controls.sunIntensity.value) || 0, 0, 8);
  state.lighting.globalFill = clamp(Number(controls.globalFill.value) || 0, 0, 4);
  state.lighting.contrast = clamp(Number(controls.lightingContrast.value) || 1, 0.3, 2.5);
  state.lighting.bloom = clamp(Number(controls.bloomStrength.value) || 0, 0, 3);
  state.display.wireframeColor = /^#[0-9a-f]{6}$/i.test(controls.wireframeColor.value)
    ? controls.wireframeColor.value
    : "#111111";
  state.display.edgeLines = controls.wireframeLines ? controls.wireframeLines.checked : true;
  state.display.windowCutLines = controls.windowCutLines ? controls.windowCutLines.checked : true;
  state.display.gridVisible = controls.gridVisible ? controls.gridVisible.checked : true;
  state.display.gridSegments = clamp(Math.round(Number(controls.gridSegments?.value) || 10), 2, 40);
}

function applyLighting() {
  const yaw = degToRad(state.lighting.sunYaw);
  const pitch = degToRad(state.lighting.sunPitch);
  const distance = 18;
  const horizontal = Math.cos(pitch) * distance;
  keyLight.position.set(
    Math.cos(yaw) * horizontal,
    Math.sin(pitch) * distance,
    Math.sin(yaw) * horizontal
  );
  keyLight.intensity = state.lighting.sunIntensity * state.lighting.contrast;
  ambient.intensity = state.lighting.globalFill;
  renderer.toneMappingExposure = clamp(
    0.92 + state.lighting.globalFill * 0.04 + (state.lighting.contrast - 1) * 0.08,
    0.65,
    1.45
  );
}

function applyDisplaySettings() {
  sliceVisualWire.material.color.set(contourColor());
  if (selectedBox.material?.color) {
    selectedBox.material.color.set(contourColor());
  }
}

function updateLightingUi() {
  controls.domeRotation.value = state.environment.rotation;
  controls.sunYaw.value = state.lighting.sunYaw;
  controls.sunPitch.value = state.lighting.sunPitch;
  controls.sunIntensity.value = state.lighting.sunIntensity;
  controls.globalFill.value = state.lighting.globalFill;
  controls.lightingContrast.value = state.lighting.contrast;
  controls.bloomStrength.value = state.lighting.bloom;
  controls.wireframeColor.value = state.display.wireframeColor;
  controls.wireframeLines.checked = state.display.edgeLines;
  if (controls.windowCutLines) {
    controls.windowCutLines.checked = state.display.windowCutLines;
  }
  controls.gridVisible.checked = state.display.gridVisible;
  controls.gridSegments.value = state.display.gridSegments;

  controls.domeRotationOut.value = String(state.environment.rotation);
  controls.sunYawOut.value = String(state.lighting.sunYaw);
  controls.sunPitchOut.value = String(state.lighting.sunPitch);
  controls.sunIntensityOut.value = formatValue(state.lighting.sunIntensity, 1);
  controls.globalFillOut.value = formatValue(state.lighting.globalFill, 1);
  controls.lightingContrastOut.value = formatValue(state.lighting.contrast, 1);
  controls.bloomStrengthOut.value = formatValue(state.lighting.bloom, 1);
  controls.gridSegmentsOut.value = String(state.display.gridSegments);
  controls.hdriName.textContent = "";
  controls.defaultHdri.classList.toggle("active", state.environment.name === "forest sky sun");
  updateSceneAvailability();
}

function updateLightingFromControls() {
  const previousWireframe = state.display.wireframe;
  const previousWireframeColor = state.display.wireframeColor;
  const previousEdgeLines = state.display.edgeLines;
  const previousWindowCutLines = state.display.windowCutLines;
  const previousGridVisible = state.display.gridVisible;
  const previousGridSegments = state.display.gridSegments;
  readLightingControls();
  applyEnvironmentReflection();
  applyLighting();
  applyDisplaySettings();
  const displayChanged =
    previousWireframe !== state.display.wireframe ||
    previousWireframeColor !== state.display.wireframeColor ||
    previousEdgeLines !== state.display.edgeLines ||
    previousWindowCutLines !== state.display.windowCutLines ||
    previousGridVisible !== state.display.gridVisible ||
    previousGridSegments !== state.display.gridSegments;
  if (displayChanged && state.sceneStarted) {
    makeRoom();
    rebuildObjects();
    updateSlicePlane();
  }
  rebuildEnvironmentDome();
  updateLightingUi();
  state.needsRender = true;
}

function setPanelVisibility(element, visible) {
  element.hidden = !visible;
  if (visible) {
    element.style.removeProperty("display");
  } else {
    element.style.display = "none";
  }
}

function updateRoomUi() {
  const { room } = state;
  const boxActive = room.shape === "box";
  const sphereActive = room.shape === "sphere";
  setPanelVisibility(controls.boxRoomControls, boxActive);
  setPanelVisibility(controls.sphereMeasureControls, sphereActive);
  setPanelVisibility(controls.sphereRoomOptions, sphereActive);
  setPanelVisibility(controls.sphereGlassControls, sphereActive && room.sphereMaterial === "glass");
  const symmetryPanel = controls.symmetryToggle?.closest(".viewport-tool-strip-left");
  if (symmetryPanel) {
    symmetryPanel.hidden = sphereActive;
  }
  if (sphereActive && state.symmetry.enabled) {
    state.symmetry.enabled = false;
    updateSymmetryUi();
  }
  if (room.shape === "box") {
    writeControlValue(controls.roomWidth, room.width);
    writeControlValue(controls.roomDepth, room.depth);
    controls.boxShell.value = room.boxShell;
    writeControlValue(controls.wallHeight, room.height);
    controls.wallShell.value = room.wallShell;
    controls.boxChamferEnabled.checked = room.chamferEnabled;
    controls.boxChamferAmount.max = String(Math.max(0, Math.min(room.width, room.depth) / 2 - 0.02));
    controls.boxChamferAmount.value = room.chamferAmount;
    controls.boxChamferSegments.value = room.chamferSegments;
    controls.boxFloorChamferEnabled.checked = room.floorChamferEnabled;
    controls.floorClosed.checked = room.floorClosed;
    const outerCeiling = boxCeilingOuterSize();
    if (removedBoxWalls().length > 0) {
      room.ceilingWidth = outerCeiling.width;
      room.ceilingDepth = outerCeiling.depth;
    }
    controls.ceilingWidth.min = String(outerCeiling.width);
    controls.ceilingDepth.min = String(outerCeiling.depth);
    controls.toggleCeiling.textContent = room.ceilingEnabled ? "remove ceiling" : "add ceiling";
    controls.toggleCeiling.classList.toggle("active", room.ceilingEnabled);
    controls.ceilingWidth.value = room.ceilingWidth;
    controls.ceilingDepth.value = room.ceilingDepth;
  } else {
    controls.sphereRadius.value = room.sphereRadius;
    controls.sphereThickness.value = room.sphereThickness;
    controls.sphereSegments.value = room.sphereSegments;
    if (controls.sphereFloorEnabled) {
      controls.sphereFloorEnabled.checked = room.sphereFloorEnabled !== false;
    }
    if (controls.sphereFloorShellRow) {
      controls.sphereFloorShellRow.hidden = room.sphereFloorEnabled === false;
    }
    controls.sphereFloorShell.max = String(room.sphereRadius);
    controls.sphereFloorShell.value = room.sphereFloorShell ?? 0.25;
    controls.glassBlur.value = room.glassBlur;
    controls.glassBlurOut.value = formatValue(room.glassBlur, 2);
  }
  $$("[data-room-shape]").forEach((button) => {
    button.classList.toggle("active", button.dataset.roomShape === room.shape);
  });
  $$("[data-sphere-material]").forEach((button) => {
    button.classList.toggle("active", button.dataset.sphereMaterial === room.sphereMaterial);
  });
  updateLightingUi();
  updateOpeningUi();
}

function updateOpeningUi() {
  const selected = getSelectedOpening();
  const sphereActive = state.room.shape === "sphere";
  const defaultLong = selected?.longEdge ?? Number(controls.openingLong.value || 2.4);
  const defaultShort = selected?.shortEdge ?? Number(controls.openingShort.value || 1.2);
  const openingStep = formatValue(spherePrecisionStep(), 3);

  controls.addSphereOpening.disabled = !sphereActive;
  controls.placeSphereOpening.disabled = !sphereActive || !selected;
  controls.openingLong.disabled = !sphereActive || !selected;
  controls.openingShort.disabled = !sphereActive || !selected;
  controls.openingLong.step = openingStep;
  controls.openingShort.step = openingStep;
  controls.openingLong.value = defaultLong;
  controls.openingShort.value = defaultShort;
  controls.openingLongOut.value = formatValue(defaultLong, 2);
  controls.openingShortOut.value = formatValue(defaultShort, 2);
  controls.placeSphereOpening.classList.toggle("active", state.room.placingOpening);
  document.querySelector(".app-shell")?.classList.toggle("placing-opening", state.room.placingOpening);

  controls.openingList.innerHTML = "";
  state.room.openings.forEach((opening) => {
    const item = document.createElement("div");
    item.className = `opening-item${opening.id === state.room.selectedOpeningId ? " selected" : ""}`;
    item.innerHTML = `<span>${opening.kind === "wall" ? "wall patch" : "window"} ${opening.longEdge.toFixed(
      1
    )} x ${opening.shortEdge.toFixed(1)}</span>`;
    item.addEventListener("click", () => {
      state.room.selectedOpeningId = state.room.selectedOpeningId === opening.id ? null : opening.id;
      state.room.placingOpening = false;
      state.room.draftOpening = null;
      updateOpeningUi();
      makeRoom();
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "REMOVE";
    remove.addEventListener("click", (event) => {
      event.stopPropagation();
      state.room.openings = state.room.openings.filter((itemOpening) => itemOpening.id !== opening.id);
      if (state.room.selectedOpeningId === opening.id) {
        state.room.selectedOpeningId = null;
      }
      state.room.placingOpening = false;
      state.room.draftOpening = null;
      makeRoom();
    });

    item.append(remove);
    controls.openingList.append(item);
  });
}

function addSphereOpening(direction = null, size = null) {
  if (!state.sceneStarted) {
    return;
  }

  if (state.room.shape !== "sphere") {
    state.room.shape = "sphere";
  }

  const angles = direction
    ? directionToAngles(direction)
    : { lon: -Math.PI * 0.24, lat: 0.16 };
  const opening = snapSphereOpeningToGrid({
    id: state.room.nextOpeningId,
    kind: openingKind(),
    longEdge: size ? clamp(Number(size.width) || 1.6, 0.2, 8) : Number(controls.openingLong.value) || 2.4,
    shortEdge: size ? clamp(Number(size.height) || 1.1, 0.2, 6) : Number(controls.openingShort.value) || 1.2,
    lon: angles.lon,
    lat: clamp(angles.lat, -1.12, 1.12),
  });

  state.room.nextOpeningId += 1;
  state.room.openings.push(opening);
  state.room.selectedOpeningId = opening.id;
  if (direction) {
    addSymmetricSphereOpening(opening);
  }
  state.room.placingOpening = !direction;
  state.room.draftOpening = null;
  makeRoom();
}

function placeSelectedOpening(direction) {
  const opening = getSelectedOpening();
  if (!opening || !direction) {
    return false;
  }

  const angles = directionToAngles(direction);
  opening.lon = angles.lon;
  opening.lat = clamp(angles.lat, -1.12, 1.12);
  opening.kind = openingKind();
  Object.assign(opening, snapSphereOpeningToGrid(opening));
  state.room.draftOpening = null;
  makeRoom();
  return true;
}

async function loadEnvironmentFromFile(file) {
  if (!file) {
    return;
  }

  const extension = file.name.split(".").pop()?.toLowerCase() || "";
  const objectUrl = URL.createObjectURL(file);

  try {
    let texture;
    if (extension === "hdr") {
      texture = await new HDRLoader().loadAsync(objectUrl);
      texture.mapping = THREE.EquirectangularReflectionMapping;
    } else {
      texture = await new THREE.TextureLoader().loadAsync(objectUrl);
      texture.mapping = THREE.EquirectangularReflectionMapping;
      texture.colorSpace = THREE.SRGBColorSpace;
    }
    texture.needsUpdate = true;
    applyEnvironmentTexture(texture, file.name, objectUrl);
  } catch (error) {
    URL.revokeObjectURL(objectUrl);
    controls.hdriName.textContent = "";
  }
}

function restoreDefaultEnvironment() {
  applyEnvironmentTexture(createDefaultEnvironmentTexture(), "forest sky sun");
}

function gradientPoint(x, y) {
  const rect = viewerCanvas.getBoundingClientRect();
  return {
    x: clamp01((x - rect.left) / Math.max(1, rect.width)),
    y: clamp01((y - rect.top) / Math.max(1, rect.height)),
  };
}

function projectPointOnGradient(pointX, pointY) {
  const gradient = state.background.gradient;
  const startX = gradient.startX;
  const startY = gradient.startY;
  const directionX = gradient.endX - startX;
  const directionY = gradient.endY - startY;
  const lengthSquared = directionX * directionX + directionY * directionY;

  if (lengthSquared <= 0.000001) {
    return 0;
  }

  return clamp01(
    ((pointX - startX) * directionX + (pointY - startY) * directionY) / lengthSquared
  );
}

function setGradientStopColor(id, color) {
  const stop = state.background.gradient.stops.find((item) => item.id === id);
  if (!stop) {
    return;
  }
  stop.color = color;
  updateBackgroundUi();
}

function setGradientStopAlpha(id, alpha) {
  const stop = state.background.gradient.stops.find((item) => item.id === id);
  if (!stop) {
    return;
  }
  stop.alpha = clamp(alpha, 0, 1);
  updateBackgroundUi();
}

function addGradientStop(position) {
  const gradient = state.background.gradient;
  const nextStop = {
    id: createGradientStopId(),
    color: "#ffffff",
    alpha: 1,
    position: clamp01(position),
  };
  gradient.stops.push(nextStop);
  state.background.selectedStopId = nextStop.id;
  updateBackgroundUi();
}

function removeGradientStop(id) {
  const gradient = state.background.gradient;
  if (gradient.stops.length <= 2) {
    return;
  }
  gradient.stops = gradient.stops.filter((stop) => stop.id !== id);
  state.background.selectedStopId = gradient.stops[1]?.id || gradient.stops[0]?.id || null;
  updateBackgroundUi();
}

function renderGradientOverlay() {
  const gradient = state.background.gradient;
  gradientOverlay.hidden = !gradient.enabled || !state.background.editGradient;
  gradientOverlay.innerHTML = "";

  if (gradientOverlay.hidden) {
    return;
  }

  const rect = viewerCanvas.getBoundingClientRect();
  const close = document.createElement("button");
  close.type = "button";
  close.className = "gradient-editor-close";
  close.textContent = "x";
  close.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    closeGradientEditor();
  });
  gradientOverlay.append(close);

  const start = { x: gradient.startX * rect.width, y: gradient.startY * rect.height };
  const end = { x: gradient.endX * rect.width, y: gradient.endY * rect.height };
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.max(1, Math.sqrt(dx * dx + dy * dy));
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

  const line = document.createElement("div");
  line.className = "gradient-editor-line";
  line.style.left = `${start.x}px`;
  line.style.top = `${start.y}px`;
  line.style.width = `${length}px`;
  line.style.transform = `rotate(${angle}deg)`;
  line.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const point = gradientPoint(event.clientX, event.clientY);
    state.background.selectedStopId = null;
    state.gradientDrag = {
      kind: "line",
      pointerX: point.x,
      pointerY: point.y,
      startX: gradient.startX,
      startY: gradient.startY,
      endX: gradient.endX,
      endY: gradient.endY,
    };
  });
  gradientOverlay.append(line);

  const makeEndpoint = (kind, point, extraClass = "") => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `gradient-editor-handle gradient-editor-endpoint ${extraClass}`;
    button.style.left = `${point.x}px`;
    button.style.top = `${point.y}px`;
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      event.stopPropagation();
      state.background.selectedStopId = null;
      state.gradientDrag = { kind };
    });
    gradientOverlay.append(button);
  };

  makeEndpoint("start", start);
  makeEndpoint("end", end);

  const makeAddButton = (position, point, extraClass) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "+";
    button.className = `gradient-editor-add ${extraClass}`;
    button.style.left = `${point.x}px`;
    button.style.top = `${point.y}px`;
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      addGradientStop(position);
    });
    gradientOverlay.append(button);
  };

  makeAddButton(0.02, start, "gradient-editor-add-start");
  makeAddButton(0.98, end, "gradient-editor-add-end");

  gradient.stops.forEach((stop) => {
    const x = lerp(start.x, end.x, stop.position);
    const y = lerp(start.y, end.y, stop.position);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `gradient-editor-handle gradient-editor-stop${
      state.background.selectedStopId === stop.id ? " gradient-editor-stop-selected" : ""
    }`;
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
    button.style.background = gradientStopToCss(stop);
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      state.background.selectedStopId = stop.id;
      renderGradientOverlay();
    });
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      event.stopPropagation();
      state.background.selectedStopId = stop.id;
      state.gradientDrag = { kind: "stop", id: stop.id };
      renderGradientOverlay();
    });
    gradientOverlay.append(button);
  });

  const selectedStop = gradient.stops.find((stop) => stop.id === state.background.selectedStopId);
  if (selectedStop) {
    const x = lerp(start.x, end.x, selectedStop.position);
    const y = lerp(start.y, end.y, selectedStop.position);
    const popover = document.createElement("div");
    popover.className = "gradient-editor-stop-popover";
    popover.style.left = `${x}px`;
    popover.style.top = `${y}px`;
    popover.innerHTML = `
      <div class="gradient-editor-stop-popover-row">
        <input class="gradient-editor-color" type="color" value="${selectedStop.color}" />
        <span class="gradient-editor-label">color</span>
      </div>
      <div class="gradient-editor-stop-popover-row">
        <span class="gradient-editor-label">alpha</span>
        <input class="value-input" type="number" min="0" max="100" step="1" value="${Math.round(
          selectedStop.alpha * 100
        )}" />
      </div>
      <button class="chip gradient-editor-remove" type="button">remove color</button>
    `;
    popover.querySelector('input[type="color"]').addEventListener("input", (event) => {
      setGradientStopColor(selectedStop.id, event.target.value);
    });
    popover.querySelector('input[type="number"]').addEventListener("input", (event) => {
      setGradientStopAlpha(selectedStop.id, Number(event.target.value) / 100);
    });
    popover.querySelector("button").addEventListener("click", () => {
      removeGradientStop(selectedStop.id);
    });
    gradientOverlay.append(popover);
  }
}

function randomGradient() {
  const base = Math.random() * 360;
  const stops = [
    { hue: base - 22, pos: 0.1, light: 72 },
    { hue: base + 4, pos: 0.43, light: 58 },
    { hue: base + 34, pos: 0.92, light: 38 },
  ].map((item, index) => ({
    id: ["start", "mid", "end"][index],
    color: hslToHex(item.hue, 58, item.light),
    alpha: 1,
    position: item.pos,
  }));
  const angle = Math.random() * Math.PI * 2;
  const spread = 0.72;
  state.background.gradient = {
    enabled: true,
    startX: clamp01(0.5 - Math.cos(angle) * spread * 0.5),
    startY: clamp01(0.5 - Math.sin(angle) * spread * 0.5),
    endX: clamp01(0.5 + Math.cos(angle) * spread * 0.5),
    endY: clamp01(0.5 + Math.sin(angle) * spread * 0.5),
    stops,
  };
  state.background.editGradient = true;
  state.background.selectedStopId = "mid";
  updateBackgroundUi();
}

function hslToHex(hue, saturation, lightness) {
  const h = ((hue % 360) + 360) % 360;
  const s = clamp(saturation, 0, 100) / 100;
  const l = clamp(lightness, 0, 100) / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r1, g1, b1] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x];
  const toHex = (value) => Math.round((value + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r1)}${toHex(g1)}${toHex(b1)}`;
}

function setFramePreset(preset) {
  state.framePreset = preset;
  applyFrameLayout();
  $$("[data-frame]").forEach((button) => {
    button.classList.toggle("active", button.dataset.frame === state.framePreset);
  });
  renderGradientOverlay();
  state.needsRender = true;
}

function resetFloatingPanelLayout() {
  const defaults = {
    ".frame-panel": {
      left: "50%",
      top: "12px",
      right: "auto",
      bottom: "auto",
      transform: "translateX(-50%)",
    },
    ".viewer-export-bar": {
      left: "50%",
      top: "auto",
      right: "auto",
      bottom: "12px",
      transform: "translateX(-50%)",
    },
    ".viewport-tool-strip-right": {
      left: "auto",
      top: "1px",
      right: "1px",
      bottom: "auto",
      transform: "none",
    },
    ".asset-layer-panel": {
      left: "auto",
      top: "68px",
      right: "12px",
      bottom: "auto",
      transform: "none",
    },
  };

  Object.entries(defaults).forEach(([selector, styles]) => {
    const panel = $(selector);
    if (!panel) {
      return;
    }
    panel.classList.remove("panel-minimized");
    Object.entries(styles).forEach(([property, value]) => {
      panel.style[property] = value;
    });
    const collapse = panel.querySelector(".floating-panel-header .panel-action:last-child");
    if (collapse) {
      collapse.textContent = "-";
    }
  });
  applyFrameLayout();
  state.needsRender = true;
}

function applyFrameLayout() {
  viewerCanvas.classList.remove(
    "viewer-frame-free",
    "viewer-frame-landscape",
    "viewer-frame-portrait",
    "viewer-frame-square"
  );
  viewerCanvas.style.removeProperty("width");
  viewerCanvas.style.removeProperty("height");

  if (!state.framePreset || !viewerStage) {
    viewerCanvas.classList.add("viewer-frame-free");
    return;
  }

  const stageRect = viewerStage.getBoundingClientRect();
  const aspect = FRAME_OPTIONS[state.framePreset].aspect;
  const padding = 4;
  let width = Math.max(1, stageRect.width - padding);
  let height = width / aspect;
  if (height > stageRect.height - padding) {
    height = Math.max(1, stageRect.height - padding);
    width = height * aspect;
  }
  viewerCanvas.style.width = `${Math.floor(width)}px`;
  viewerCanvas.style.height = `${Math.floor(height)}px`;
  viewerCanvas.classList.add(`viewer-frame-${state.framePreset}`);
}

function getPreviewAspect() {
  if (state.framePreset) {
    return FRAME_OPTIONS[state.framePreset].aspect;
  }
  const rect = viewerCanvas.getBoundingClientRect();
  return Math.max(0.01, rect.width / Math.max(1, rect.height));
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function getExportDimensions() {
  const aspect = getPreviewAspect();
  const longEdge = clamp(
    Math.round(state.imageExport.longEdge * state.imageExport.scale * (state.imageExport.dpi / 72)),
    1,
    8192
  );
  return {
    width: aspect >= 1 ? longEdge : Math.max(1, Math.round(longEdge * aspect)),
    height: aspect >= 1 ? Math.max(1, Math.round(longEdge / aspect)) : longEdge,
  };
}

async function exportPreviewImage() {
  if (!state.sceneStarted) {
    return;
  }

  const format = state.imageExport.format;
  const { width, height } = getExportDimensions();

  const previousSize = viewerCanvas.getBoundingClientRect();
  const previousPixelRatio = renderer.getPixelRatio();
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  updateCamera(width, height);
  renderer.render(scene, camera);
  if (bloomCanvas) {
    bloomCanvas.width = width;
    bloomCanvas.height = height;
    renderBloomOverlay();
  }

  const exportCanvas = document.createElement("canvas");
  exportCanvas.width = width;
  exportCanvas.height = height;
  const context = exportCanvas.getContext("2d");
  drawPreviewBackground(context, width, height);
  context.drawImage(renderer.domElement, 0, 0, width, height);
  if (state.lighting.bloom > 0 && bloomCanvas) {
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = clamp(0.12 + state.lighting.bloom * 0.16, 0, 0.68);
    context.drawImage(bloomCanvas, 0, 0, width, height);
    context.globalAlpha = 1;
    context.globalCompositeOperation = "source-over";
  }

  renderer.setPixelRatio(previousPixelRatio);
  renderer.setSize(previousSize.width, previousSize.height, false);
  if (bloomCanvas) {
    bloomCanvas.width = Math.max(1, Math.floor(previousSize.width * previousPixelRatio));
    bloomCanvas.height = Math.max(1, Math.floor(previousSize.height * previousPixelRatio));
  }
  updateCamera(previousSize.width, previousSize.height);
  state.needsRender = true;

  const mime = format === "jpg" ? "image/jpeg" : "image/png";
  exportCanvas.toBlob(
    (blob) => {
      if (blob) {
        downloadBlob(blob, `rooms-preview.${format}`);
      }
    },
    mime,
    0.92
  );
}

function svgEscape(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function svgNumber(value) {
  return Number(value.toFixed(2)).toString();
}

function projectLinePoint(point, width, height) {
  const projected = point.clone().project(camera);
  if (![projected.x, projected.y, projected.z].every(Number.isFinite)) {
    return null;
  }
  return {
    x: (projected.x * 0.5 + 0.5) * width,
    y: (0.5 - projected.y * 0.5) * height,
    z: projected.z,
  };
}

function getLineObjectIndices(line) {
  const geometry = line.geometry;
  const position = geometry.getAttribute("position");
  const index = geometry.getIndex();
  const count = index ? index.count : position.count;
  const at = (itemIndex) => (index ? index.getX(itemIndex) : itemIndex);
  const segments = [];

  if (line.isLineSegments || line.type === "LineSegments") {
    for (let i = 0; i < count - 1; i += 2) {
      segments.push([at(i), at(i + 1)]);
    }
    return segments;
  }

  for (let i = 0; i < count - 1; i += 1) {
    segments.push([at(i), at(i + 1)]);
  }
  if ((line.isLineLoop || line.type === "LineLoop") && count > 2) {
    segments.push([at(count - 1), at(0)]);
  }
  return segments;
}

function collectSvgLineSegments(width, height) {
  const segments = [];
  const pointA = new THREE.Vector3();
  const pointB = new THREE.Vector3();
  [roomGroup, objectGroup].forEach((group) => {
    group.updateMatrixWorld(true);
    group.traverse((child) => {
      if (!child.visible || !(child.isLine || child.isLineSegments || child.isLineLoop) || !child.geometry?.attributes?.position) {
        return;
      }
      const material = Array.isArray(child.material) ? child.material[0] : child.material;
      if (material?.opacity !== undefined && material.opacity <= 0.01) {
        return;
      }
      const position = child.geometry.getAttribute("position");
      const color = material?.color ? `#${material.color.getHexString()}` : `#${contourColor().toString(16).padStart(6, "0")}`;
      const opacity = clamp(material?.opacity ?? 1, 0, 1);
      getLineObjectIndices(child).forEach(([startIndex, endIndex]) => {
        pointA.fromBufferAttribute(position, startIndex).applyMatrix4(child.matrixWorld);
        pointB.fromBufferAttribute(position, endIndex).applyMatrix4(child.matrixWorld);
        const start = projectLinePoint(pointA, width, height);
        const end = projectLinePoint(pointB, width, height);
        if (!start || !end) {
          return;
        }
        if ((start.z < -1 && end.z < -1) || (start.z > 1 && end.z > 1)) {
          return;
        }
        segments.push({ start, end, color, opacity });
      });
    });
  });
  return segments;
}

function buildLineSvg(width, height, segments) {
  const paths = segments
    .map(
      ({ start, end, color, opacity }) =>
        `<path d="M ${svgNumber(start.x)} ${svgNumber(start.y)} L ${svgNumber(end.x)} ${svgNumber(end.y)}" stroke="${svgEscape(
          color
        )}" stroke-opacity="${svgNumber(opacity)}" />`
    )
    .join("\n  ");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">
  <g stroke-linecap="square" stroke-linejoin="miter" stroke-width="1">
  ${paths}
  </g>
</svg>
`;
}

function exportSceneSvgLines() {
  if (!state.sceneStarted || !state.display.wireframe) {
    return;
  }

  const { width, height } = getExportDimensions();
  const previousSize = viewerCanvas.getBoundingClientRect();
  makeRoom();
  rebuildObjects();
  updateCamera(width, height);
  scene.updateMatrixWorld(true);
  const segments = collectSvgLineSegments(width, height);
  updateCamera(previousSize.width, previousSize.height);
  state.needsRender = true;

  const svg = buildLineSvg(width, height, segments);
  downloadBlob(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), "rooms-lines.svg");
}

function fbxSafeName(value, fallback = "Object") {
  const clean = String(value || fallback).replace(/[^a-z0-9_ -]/gi, "_").trim();
  return clean || fallback;
}

function fbxNumber(value) {
  if (!Number.isFinite(value)) {
    return "0";
  }
  return Number(value.toFixed(6)).toString();
}

function fbxArray(values) {
  return values.map(fbxNumber).join(",");
}

function fbxColorFromMaterial(material) {
  const source = Array.isArray(material) ? material[0] : material;
  const color = source?.color || new THREE.Color(0xffffff);
  const opacity = source?.opacity ?? 1;
  return {
    r: color.r,
    g: color.g,
    b: color.b,
    opacity: clamp(opacity, 0, 1),
  };
}

function collectExportMeshes() {
  const meshes = [];
  [roomGroup, objectGroup].forEach((group) => {
    group.updateMatrixWorld(true);
    group.traverse((child) => {
      if (!child.isMesh || !child.visible || !child.geometry?.attributes?.position) {
        return;
      }
      const material = Array.isArray(child.material) ? child.material[0] : child.material;
      if (material?.opacity !== undefined && material.opacity <= 0.01) {
        return;
      }
      meshes.push(child);
    });
  });
  return meshes;
}

function meshToFbxGeometry(mesh, geometryId, modelId, materialId, name) {
  const geometry = mesh.geometry;
  const position = geometry.getAttribute("position");
  const index = geometry.getIndex();
  const vertices = [];
  const polygonVertexIndex = [];
  const worldPoint = new THREE.Vector3();

  for (let i = 0; i < position.count; i += 1) {
    worldPoint.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
    vertices.push(worldPoint.x, worldPoint.y, worldPoint.z);
  }

  if (index) {
    for (let i = 0; i < index.count - 2; i += 3) {
      polygonVertexIndex.push(index.getX(i), index.getX(i + 1), -index.getX(i + 2) - 1);
    }
  } else {
    for (let i = 0; i < position.count - 2; i += 3) {
      polygonVertexIndex.push(i, i + 1, -i - 3);
    }
  }

  const material = fbxColorFromMaterial(mesh.material);
  const materialName = `${name}_mat`;

  return {
    geometry: `\tGeometry: ${geometryId}, "Geometry::${name}", "Mesh" {
\t\tVertices: *${vertices.length} {
\t\t\ta: ${fbxArray(vertices)}
\t\t}
\t\tPolygonVertexIndex: *${polygonVertexIndex.length} {
\t\t\ta: ${polygonVertexIndex.join(",")}
\t\t}
\t\tGeometryVersion: 124
\t\tLayerElementMaterial: 0 {
\t\t\tVersion: 101
\t\t\tName: ""
\t\t\tMappingInformationType: "AllSame"
\t\t\tReferenceInformationType: "IndexToDirect"
\t\t\tMaterials: *1 {
\t\t\t\ta: 0
\t\t\t}
\t\t}
\t\tLayer: 0 {
\t\t\tVersion: 100
\t\t\tLayerElement:  {
\t\t\t\tType: "LayerElementMaterial"
\t\t\t\tTypedIndex: 0
\t\t\t}
\t\t}
\t}`,
    model: `\tModel: ${modelId}, "Model::${name}", "Mesh" {
\t\tVersion: 232
\t\tProperties70:  {
\t\t\tP: "Lcl Translation", "Lcl Translation", "", "A",0,0,0
\t\t\tP: "Lcl Rotation", "Lcl Rotation", "", "A",0,0,0
\t\t\tP: "Lcl Scaling", "Lcl Scaling", "", "A",1,1,1
\t\t}
\t\tShading: T
\t\tCulling: "CullingOff"
\t}`,
    material: `\tMaterial: ${materialId}, "Material::${materialName}", "" {
\t\tVersion: 102
\t\tShadingModel: "phong"
\t\tMultiLayer: 0
\t\tProperties70:  {
\t\t\tP: "DiffuseColor", "Color", "", "A",${fbxNumber(material.r)},${fbxNumber(material.g)},${fbxNumber(material.b)}
\t\t\tP: "AmbientColor", "Color", "", "A",${fbxNumber(material.r * 0.35)},${fbxNumber(material.g * 0.35)},${fbxNumber(material.b * 0.35)}
\t\t\tP: "SpecularColor", "Color", "", "A",0.12,0.12,0.12
\t\t\tP: "TransparencyFactor", "Number", "", "A",${fbxNumber(1 - material.opacity)}
\t\t\tP: "Opacity", "Number", "", "A",${fbxNumber(material.opacity)}
\t\t}
\t}`,
    connections: [
      `\tC: "OO",${geometryId},${modelId}`,
      `\tC: "OO",${materialId},${modelId}`,
      `\tC: "OO",${modelId},0`,
    ],
  };
}

function buildFbxAscii(meshes) {
  let nextId = 100000;
  const objects = [];
  const connections = [];

  meshes.forEach((mesh, index) => {
    const baseName = fbxSafeName(mesh.name || mesh.userData.id || `mesh_${index + 1}`, `mesh_${index + 1}`);
    const name = `${baseName}_${index + 1}`;
    const geometryId = nextId++;
    const modelId = nextId++;
    const materialId = nextId++;
    const item = meshToFbxGeometry(mesh, geometryId, modelId, materialId, name);
    objects.push(item.geometry, item.model, item.material);
    connections.push(...item.connections);
  });

  return `; FBX 7.4.0 project file
FBXHeaderExtension:  {
\tFBXHeaderVersion: 1003
\tFBXVersion: 7400
\tCreator: "Rooms"
}
GlobalSettings:  {
\tVersion: 1000
\tProperties70:  {
\t\tP: "UpAxis", "int", "Integer", "",1
\t\tP: "UpAxisSign", "int", "Integer", "",1
\t\tP: "FrontAxis", "int", "Integer", "",2
\t\tP: "FrontAxisSign", "int", "Integer", "",1
\t\tP: "CoordAxis", "int", "Integer", "",0
\t\tP: "CoordAxisSign", "int", "Integer", "",1
\t\tP: "UnitScaleFactor", "double", "Number", "",100
\t}
}
Documents:  {
\tCount: 1
\tDocument: 123456789, "Rooms", "Scene" {
\t\tProperties70:  {
\t\t\tP: "SourceObject", "object", "", ""
\t\t\tP: "ActiveAnimStackName", "KString", "", "", ""
\t\t}
\t\tRootNode: 0
\t}
}
References:  {
}
Definitions:  {
\tVersion: 100
\tCount: ${objects.length}
}
Objects:  {
${objects.join("\n")}
}
Connections:  {
${connections.join("\n")}
}
`;
}

function exportSceneFbx() {
  if (!state.sceneStarted) {
    return;
  }
  makeRoom();
  rebuildObjects();
  roomGroup.updateMatrixWorld(true);
  objectGroup.updateMatrixWorld(true);
  const meshes = collectExportMeshes();
  const fbx = buildFbxAscii(meshes);
  downloadBlob(new Blob([fbx], { type: "application/octet-stream" }), "rooms-scene.fbx");
}

function setupPanelChrome() {
  setupSidebarResize();
  setupSidebarPanels();
  setupFloatingPanel(".frame-panel", "FRAME");
  setupFloatingPanel(".viewer-export-bar", "EXPORT");
  setupFloatingPanel(".viewport-tool-strip-right", "VIEW");
  setupFloatingPanel(".asset-layer-panel", "ASSET LAYERS");
}

function setupUndoCapture() {
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (
        event.target.closest(
          "button, input, select, textarea, .object-item, .opening-item, .gradient-editor-overlay"
        )
      ) {
        pushUndoSnapshot();
      }
    },
    true
  );

  document.addEventListener(
    "focusin",
    (event) => {
      if (event.target.closest("input, select, textarea")) {
        pushUndoSnapshot();
      }
    },
    true
  );

  window.addEventListener(
    "keydown",
    (event) => {
      const key = event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && key === "z") {
        event.preventDefault();
        event.stopPropagation();
        undoLastChange();
      }
    },
    true
  );
}

function setupSidebarResize() {
  if (!workspace || !sidebarResizeHandle) {
    return;
  }

  sidebarResizeHandle.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    const workspaceRect = workspace.getBoundingClientRect();

    const moveSidebar = (moveEvent) => {
      const width = clamp(moveEvent.clientX - workspaceRect.left, 220, Math.min(520, workspaceRect.width * 0.55));
      workspace.style.setProperty("--sidebar-width", `${Math.round(width)}px`);
      applyFrameLayout();
      renderGradientOverlay();
      state.needsRender = true;
    };

    const stopResize = () => {
      document.body.classList.remove("resizing-sidebar");
      window.removeEventListener("pointermove", moveSidebar);
      window.removeEventListener("pointerup", stopResize);
    };

    document.body.classList.add("resizing-sidebar");
    sidebarResizeHandle.setPointerCapture?.(event.pointerId);
    window.addEventListener("pointermove", moveSidebar);
    window.addEventListener("pointerup", stopResize);
  });
}

function setupSidebarPanels() {
  if (!sidebar) {
    return;
  }

  let draggedPanel = null;
  const panels = Array.from(sidebar.querySelectorAll(":scope > .panel"));

  panels.forEach((panel, index) => {
    if (panel.querySelector(":scope > .panel-header")) {
      return;
    }

    const title = panel.querySelector(":scope > .panel-title");
    if (!title) {
      return;
    }

    const titleKey = title.textContent.trim().toLowerCase();
    const panelAliases = {
      "selected object size": "size",
      "selected object position": "position",
      "selected object rotate": "rotate",
    };
    panel.dataset.panelId = panelAliases[titleKey] || titleKey.replace(/\s+/g, "-") || `panel-${index}`;
    const header = document.createElement("div");
    header.className = "panel-header";
    const actions = document.createElement("div");
    actions.className = "panel-actions";
    const collapse = document.createElement("button");
    collapse.className = "panel-action";
    collapse.type = "button";
    collapse.textContent = "-";
    collapse.title = "minimize panel";
    const move = document.createElement("button");
    move.className = "panel-action";
    move.type = "button";
    move.textContent = "::";
    move.title = "drag panel";
    actions.append(move, collapse);

    title.replaceWith(header);
    header.append(title, actions);

    const body = document.createElement("div");
    body.className = "panel-body";
    while (header.nextSibling) {
      body.append(header.nextSibling);
    }
    panel.append(body);

    collapse.addEventListener("click", (event) => {
      event.stopPropagation();
      panel.classList.toggle("panel-minimized");
      collapse.textContent = panel.classList.contains("panel-minimized") ? "+" : "-";
    });

    header.draggable = true;
    header.addEventListener("dragstart", (event) => {
      draggedPanel = panel;
      panel.classList.add("dragging-panel");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", panel.dataset.panelId);
    });
    header.addEventListener("dragend", () => {
      panel.classList.remove("dragging-panel");
      draggedPanel = null;
    });
  });

  sidebar.addEventListener("dragover", (event) => {
    if (!draggedPanel) {
      return;
    }
    event.preventDefault();
    const target = event.target.closest(".panel");
    if (!target || target === draggedPanel || target.parentElement !== sidebar) {
      return;
    }
    const rect = target.getBoundingClientRect();
    const before = event.clientY < rect.top + rect.height / 2;
    sidebar.insertBefore(draggedPanel, before ? target : target.nextSibling);
  });

  arrangeInitialSidebarPanels();
}

function arrangeInitialSidebarPanels() {
  if (!sidebar) {
    return;
  }

  const order = ["room", "light", "background", "asset-library", "slice"];
  order.forEach((id) => {
    const panel = sidebar.querySelector(`.panel[data-panel-id="${id}"]`);
    if (panel) {
      sidebar.appendChild(panel);
      panel.classList.remove("panel-minimized");
      const collapse = panel.querySelector(".panel-header .panel-action:last-child");
      if (collapse) {
        collapse.textContent = "-";
      }
    }
  });
}

function setupFloatingPanel(selector, label) {
  const panel = $(selector);
  const stage = panel?.offsetParent || $(".stage-wrap");
  if (!panel || !stage || panel.querySelector(":scope > .floating-panel-header")) {
    return;
  }

  const existingTitle =
    panel.querySelector(":scope > .panel-title") ||
    panel.querySelector(":scope > .viewer-export-title");
  const title = existingTitle || document.createElement("div");
  title.classList.add(existingTitle?.classList.contains("viewer-export-title") ? "viewer-export-title" : "panel-title");
  if (!existingTitle) {
    title.textContent = label;
  }

  const header = document.createElement("div");
  header.className = "floating-panel-header";
  const actions = document.createElement("div");
  actions.className = "panel-actions";
  const collapse = document.createElement("button");
  collapse.className = "panel-action";
  collapse.type = "button";
  collapse.textContent = "-";
  collapse.title = "minimize panel";
  const move = document.createElement("button");
  move.className = "panel-action";
  move.type = "button";
  move.textContent = "::";
  move.title = "drag panel";
  actions.append(move, collapse);

  if (existingTitle) {
    existingTitle.replaceWith(header);
  } else {
    panel.prepend(header);
  }
  header.append(title, actions);

  const body = document.createElement("div");
  body.className = "panel-body";
  while (header.nextSibling) {
    body.append(header.nextSibling);
  }
  panel.append(body);

  collapse.addEventListener("click", (event) => {
    event.stopPropagation();
    panel.classList.toggle("panel-minimized");
    collapse.textContent = panel.classList.contains("panel-minimized") ? "+" : "-";
  });

  const startPanelDrag = (event) => {
    event.preventDefault();
    const pointerId = event.pointerId;
    const stageRect = stage.getBoundingClientRect();
    const panelRect = panel.getBoundingClientRect();
    const offsetX = event.clientX - panelRect.left;
    const offsetY = event.clientY - panelRect.top;

    panel.style.left = `${panelRect.left - stageRect.left}px`;
    panel.style.top = `${panelRect.top - stageRect.top}px`;
    panel.style.right = "auto";
    panel.style.bottom = "auto";
    panel.style.transform = "none";

    const movePanel = (moveEvent) => {
      const nextLeft = clamp(moveEvent.clientX - stageRect.left - offsetX, 10, stageRect.width - panel.offsetWidth - 10);
      const nextTop = clamp(moveEvent.clientY - stageRect.top - offsetY, 10, stageRect.height - panel.offsetHeight - 10);
      panel.style.left = `${nextLeft}px`;
      panel.style.top = `${nextTop}px`;
    };
    const stopMove = () => {
      if (panel.hasPointerCapture?.(pointerId)) {
        panel.releasePointerCapture?.(pointerId);
      }
      window.removeEventListener("pointermove", movePanel, true);
      window.removeEventListener("pointerup", stopMove, true);
      window.removeEventListener("pointercancel", stopMove, true);
      window.removeEventListener("blur", stopMove, true);
    };

    panel.setPointerCapture?.(pointerId);
    window.addEventListener("pointermove", movePanel, true);
    window.addEventListener("pointerup", stopMove, true);
    window.addEventListener("pointercancel", stopMove, true);
    window.addEventListener("blur", stopMove, true);
  };

  header.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) {
      return;
    }
    startPanelDrag(event);
  });

  move.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
    startPanelDrag(event);
  });
}

function bindEvents() {
  const viewportToolStrips = $$(".viewport-tool-strip");
  ["pointerdown", "pointerup", "pointermove", "click", "dblclick", "wheel", "contextmenu"].forEach((eventName) => {
    viewportToolStrips.forEach((strip) => {
      strip.addEventListener(eventName, (event) => {
        event.stopPropagation();
      });
    });
  });
  controls.startScene.addEventListener("click", startScene);
  controls.symmetryToggle.addEventListener("click", () => {
    state.symmetry.enabled = !state.symmetry.enabled;
    updateSymmetryUi();
  });
  controls.orthographicToggle.addEventListener("click", () => {
    state.camera.orthographic = !state.camera.orthographic;
    state.camera.viewPreset = null;
    updateCameraUi();
    state.needsRender = true;
  });
  controls.cameraViewButtons.forEach((button) => {
    button.addEventListener("click", () => applyCameraViewPreset(button.dataset.cameraView));
  });
  controls.addChair.addEventListener("click", () => createObject("chair"));
  controls.addTable.addEventListener("click", () => createObject("table"));
  controls.addBlock.addEventListener("click", () => createObject("block"));
  controls.addPanel.addEventListener("click", () => createObject("panel"));

  [
    controls.roomWidth,
    controls.roomDepth,
    controls.boxShell,
    controls.wallHeight,
    controls.wallShell,
    controls.boxChamferEnabled,
    controls.boxChamferAmount,
    controls.boxChamferSegments,
    controls.boxFloorChamferEnabled,
    controls.floorClosed,
    controls.ceilingWidth,
    controls.ceilingDepth,
    controls.sphereRadius,
    controls.sphereThickness,
    controls.sphereSegments,
    controls.sphereFloorEnabled,
    controls.sphereFloorShell,
    controls.glassBlur,
  ].forEach((control) => {
    control.addEventListener("input", updateRoomFromControls);
    control.addEventListener("change", updateRoomFromControls);
  });

  controls.toggleCeiling.addEventListener("click", () => {
    readRoomControls();
    if (!state.room.ceilingEnabled) {
      const outerCeiling = boxCeilingOuterSize();
      state.room.ceilingWidth = outerCeiling.width;
      state.room.ceilingDepth = outerCeiling.depth;
      controls.ceilingWidth.value = state.room.ceilingWidth;
      controls.ceilingDepth.value = state.room.ceilingDepth;
    }
    state.room.ceilingEnabled = !state.room.ceilingEnabled;
    updateRoomFromControls();
  });

  $$("[data-room-shape]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextShape = button.dataset.roomShape;
      const shapeChanged = state.room.shape !== nextShape;
      state.room.shape = nextShape;
      if (shapeChanged) {
        clearSceneForRoomShapeChange();
      }
      if (state.room.shape === "sphere" && state.room.sphereMaterial === "glass" && !state.environment.texture) {
        restoreDefaultEnvironment();
        return;
      }
      readRoomControls();
      fitCameraToRoom();
      if (state.sceneStarted) {
        makeRoom();
        rebuildObjects();
      }
      updateRoomUi();
      state.needsRender = true;
    });
  });

  $$("[data-sphere-material]").forEach((button) => {
    button.addEventListener("click", () => {
      state.room.sphereMaterial = button.dataset.sphereMaterial;
      if (state.room.sphereMaterial === "glass" && !state.environment.texture) {
        restoreDefaultEnvironment();
        return;
      }
      state.room.openings.forEach((opening) => {
        opening.kind = openingKind();
      });
      if (state.sceneStarted) {
        makeRoom();
      }
      updateRoomUi();
      state.needsRender = true;
    });
  });

  controls.addSphereOpening.addEventListener("click", () => addSphereOpening());
  controls.placeSphereOpening.addEventListener("click", () => {
    if (state.room.shape !== "sphere") {
      return;
    }
    const selected = getSelectedOpening();
    state.room.pendingWindow = {
      width: selected?.longEdge ?? (Number(controls.openingLong.value) || 2.4),
      height: selected?.shortEdge ?? (Number(controls.openingShort.value) || 1.2),
    };
    if (!selected) {
      state.room.placingOpening = true;
      state.room.draftOpening = null;
      updateOpeningUi();
      return;
    }
    state.room.placingOpening = !state.room.placingOpening;
    state.room.draftOpening = null;
    updateOpeningUi();
  });
  controls.openingLong.addEventListener("input", (event) => {
    const opening = getSelectedOpening();
    const value = Number(event.target.value);
    controls.openingLongOut.value = formatValue(value, 2);
    if (!opening) {
      return;
    }
    opening.longEdge = value;
    makeRoom();
  });
  controls.openingShort.addEventListener("input", (event) => {
    const opening = getSelectedOpening();
    const value = Number(event.target.value);
    controls.openingShortOut.value = formatValue(value, 2);
    if (!opening) {
      return;
    }
    opening.shortEdge = value;
    makeRoom();
  });

  controls.loadHdri.addEventListener("click", () => controls.hdriInput.click());
  controls.hdriInput.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    void loadEnvironmentFromFile(file);
    event.target.value = "";
  });
  controls.defaultHdri.addEventListener("click", restoreDefaultEnvironment);
  controls.placeWindow.addEventListener("click", beginWindowPlacement);
  controls.centerWindow.addEventListener("click", centerSelectedWindow);
  controls.removeWindow.addEventListener("click", removeSelectedWindow);
  controls.removeWall.addEventListener("click", removeSelectedBoxWall);
  controls.addWall.addEventListener("click", addSelectedBoxWall);
  controls.lookSurface.addEventListener("click", lookAtSelectedSurface);
  [controls.chamferEditAmount, controls.chamferEditSegments].forEach((control) => {
    control.addEventListener("input", () => applyChamferEditorToSelection(false));
    control.addEventListener("change", () => applyChamferEditorToSelection(false));
  });
  controls.applyChamferAll.addEventListener("click", () => applyChamferEditorToSelection(true));
  [controls.windowOffsetX, controls.windowOffsetY].forEach((control) => {
    control.addEventListener("input", updateWindowPositionFromSliders);
    control.addEventListener("change", updateWindowPositionFromSliders);
  });
  [controls.windowWidth, controls.windowHeight].forEach((control) => {
    control.addEventListener("input", updateSelectedBoxOpeningSize);
    control.addEventListener("change", updateSelectedBoxOpeningSize);
  });

  [
    controls.domeRotation,
    controls.sunYaw,
    controls.sunPitch,
    controls.sunIntensity,
    controls.globalFill,
    controls.lightingContrast,
    controls.bloomStrength,
    controls.wireframeColor,
    controls.wireframeLines,
    controls.windowCutLines,
    controls.gridVisible,
    controls.gridSegments,
  ].filter(Boolean).forEach((control) => {
    control.addEventListener("input", updateLightingFromControls);
    control.addEventListener("change", updateLightingFromControls);
  });

  controls.wireframeMode.addEventListener("click", showWireframeScene);

  [
    controls.sizeX,
    controls.sizeY,
    controls.sizeZ,
    controls.posX,
    controls.posY,
    controls.posZ,
    controls.yaw,
    controls.pitch,
    controls.roll,
    controls.groundSnap,
  ].forEach((control) => {
    control.addEventListener("input", updateSelectedFromControls);
    control.addEventListener("change", updateSelectedFromControls);
  });

  $$(".flip-grid button").forEach((button) => {
    button.addEventListener("click", () => {
      const [axis, amount] = button.dataset.flip.split(":");
      flipSelected(axis, Number(amount));
    });
  });

  [
    controls.sliceEnabled,
    controls.sliceIncludeFloor,
    controls.sliceOffset,
    controls.sliceYaw,
    controls.slicePitch,
    controls.sliceRoll,
  ].forEach((control) => {
    const updateSlice = () => {
      updateSlicePlane();
      if (state.sceneStarted) {
        makeRoom();
      }
    };
    control.addEventListener("input", updateSlice);
    control.addEventListener("change", updateSlice);
  });
  controls.sliceCapButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.slice.capMode = button.dataset.sliceCap;
      updateSlicePlane();
      if (state.sceneStarted) {
        makeRoom();
      }
    });
  });

  $("[data-bg-preset=\"#ffffff\"]")?.addEventListener("click", () => {
    state.background.color = "#ffffff";
    state.background.gradient.enabled = false;
    state.background.editGradient = false;
    updateBackgroundUi();
  });
  $("[data-bg-preset=\"#000000\"]")?.addEventListener("click", () => {
    state.background.color = "#000000";
    state.background.gradient.enabled = false;
    state.background.editGradient = false;
    updateBackgroundUi();
  });
  controls.backgroundColor.addEventListener("input", (event) => {
    state.background.color = event.target.value;
    state.background.gradient.enabled = false;
    state.background.editGradient = false;
    updateBackgroundUi();
  });
  controls.backgroundColor.addEventListener("change", (event) => {
    state.background.color = event.target.value;
    state.background.gradient.enabled = false;
    state.background.editGradient = false;
    updateBackgroundUi();
  });
  controls.gradientToggle.addEventListener("click", () => {
    state.background.gradient.enabled = !state.background.gradient.enabled;
    if (state.background.gradient.enabled) {
      state.background.editGradient = true;
    }
    updateBackgroundUi();
  });
  controls.gradientEdit.addEventListener("click", () => {
    state.background.editGradient = !state.background.editGradient;
    if (state.background.editGradient) {
      state.background.gradient.enabled = true;
    }
    updateBackgroundUi();
  });
  controls.gradientRandom.addEventListener("click", randomGradient);

  document.addEventListener(
    "pointerdown",
    (event) => {
      if (!state.background.editGradient) {
        return;
      }
      if (
        event.target.closest(
          ".gradient-editor-overlay, #gradientToggle, #gradientEdit, #gradientRandom, #gradientStrip"
        )
      ) {
        return;
      }
      closeGradientEditor();
    },
    true
  );

  gradientOverlay.addEventListener("pointerdown", (event) => {
    if (event.target === gradientOverlay) {
      state.background.selectedStopId = null;
      renderGradientOverlay();
    }
  });

  document.addEventListener("pointermove", (event) => {
    if (!state.gradientDrag) {
      return;
    }
    const point = gradientPoint(event.clientX, event.clientY);
    const gradient = state.background.gradient;
    const drag = state.gradientDrag;

    if (drag.kind === "start") {
      gradient.startX = point.x;
      gradient.startY = point.y;
    } else if (drag.kind === "end") {
      gradient.endX = point.x;
      gradient.endY = point.y;
    } else if (drag.kind === "line") {
      const dx = point.x - drag.pointerX;
      const dy = point.y - drag.pointerY;
      const minX = Math.min(drag.startX + dx, drag.endX + dx);
      const maxX = Math.max(drag.startX + dx, drag.endX + dx);
      const minY = Math.min(drag.startY + dy, drag.endY + dy);
      const maxY = Math.max(drag.startY + dy, drag.endY + dy);
      const adjustX = minX < 0 ? -minX : maxX > 1 ? 1 - maxX : 0;
      const adjustY = minY < 0 ? -minY : maxY > 1 ? 1 - maxY : 0;
      gradient.startX = drag.startX + dx + adjustX;
      gradient.startY = drag.startY + dy + adjustY;
      gradient.endX = drag.endX + dx + adjustX;
      gradient.endY = drag.endY + dy + adjustY;
    } else if (drag.kind === "stop") {
      const stop = gradient.stops.find((item) => item.id === drag.id);
      if (stop) {
        stop.position = projectPointOnGradient(point.x, point.y);
      }
    }
    updateBackgroundUi();
  });

  document.addEventListener("pointerup", () => {
    state.gradientDrag = null;
  });

  viewerCanvas.addEventListener("pointerdown", (event) => {
    if (event.target !== canvas) {
      return;
    }
    viewerCanvas.focus({ preventScroll: true });
    event.preventDefault();
    updateCamera();
    if (state.room.placingSliceCapPatch) {
      const hit = getSliceCapHit(event);
      pushUndoSnapshot();
      finishSliceCapPatchPlacement(hit);
      return;
    }
    if (state.room.shape === "box" && state.room.placingWindow) {
      const hit = getBoxWallHit(event);
      pushUndoSnapshot();
      finishWindowPlacement(hit);
      return;
    }
    if (state.room.shape === "sphere" && state.room.placingOpening) {
      const direction = getSpherePointerDirection(event);
      if (direction) {
        pushUndoSnapshot();
        if (!getSelectedOpening()) {
          addSphereOpening(direction, state.room.pendingWindow);
          state.room.placingOpening = false;
          state.room.pendingWindow = null;
          state.room.draftOpening = null;
          document.querySelector(".app-shell")?.classList.remove("placing-opening");
        } else {
          placeSelectedOpening(direction);
          state.room.openingDragActive = true;
          viewerCanvas.setPointerCapture?.(event.pointerId);
        }
      }
      return;
    }
    state.room.pointerOpeningId = state.room.shape === "box" ? getBoxOpeningHit(event)?.id || null : null;
    state.room.pointerSliceCapOpeningId = getSliceCapOpeningHit(event)?.id || null;
    const sliceCapHit = state.room.pointerOpeningId || state.room.pointerSliceCapOpeningId ? null : getSliceCapHit(event);
    const chamferHit = sliceCapHit ? null : getChamferHit(event);
    const wallHit = state.room.shape === "box" && !sliceCapHit && !chamferHit ? getBoxWallHit(event) : null;
    state.room.pointerSliceCapHit = sliceCapHit;
    state.room.pointerChamferHit = chamferHit;
    state.room.pointerWallHit = wallHit;
    state.room.pointerMissingWallHit =
      state.room.shape === "box" && !state.room.pointerWallHit && !state.room.pointerSliceCapHit && !state.room.pointerChamferHit
        ? getBoxMissingWallHit(event)
        : null;
    state.room.pointerSphereOpeningId = state.room.shape === "sphere" ? getSphereOpeningHit(event)?.id || null : null;
    state.room.pointerSphereDirection = state.room.shape === "sphere" ? getSpherePointerDirection(event) : null;
    state.camera.dragging = true;
    state.camera.dragMode = event.button === 1 || event.button === 2 || event.shiftKey ? "pan" : "orbit";
    state.camera.dragX = event.clientX;
    state.camera.dragY = event.clientY;
    state.camera.moved = false;
    viewerCanvas.setPointerCapture?.(event.pointerId);
  });
  viewerCanvas.addEventListener("pointermove", (event) => {
    if (state.room.placingSliceCapPatch) {
      state.slice.draftCapOpening = makeSliceCapOpeningFromHit(getSliceCapHit(event));
      makeRoom();
      state.needsRender = true;
      return;
    }
    if (state.room.shape === "box" && state.room.placingWindow) {
      state.room.draftWindow = makeWindowFromHit(getBoxWallHit(event));
      makeRoom();
      state.needsRender = true;
      return;
    }
    if (state.room.shape === "sphere" && state.room.placingOpening && !state.room.openingDragActive) {
      state.room.draftOpening = makeSphereOpeningFromDirection(getSpherePointerDirection(event), state.room.pendingWindow);
      makeRoom();
      state.needsRender = true;
      return;
    }
    if (state.room.openingDragActive) {
      placeSelectedOpening(getSpherePointerDirection(event));
      return;
    }
    if (!state.camera.dragging) {
      updateBoxWallHover(event);
      return;
    }
    const dx = event.clientX - state.camera.dragX;
    const dy = event.clientY - state.camera.dragY;
    state.camera.dragX = event.clientX;
    state.camera.dragY = event.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 2) {
      state.camera.moved = true;
    }
    if (state.camera.dragMode === "pan") {
      panCamera(dx, dy);
    } else {
      clearCameraViewPreset();
      state.camera.azimuth += dx * 0.008 * state.camera.orbitSpeed;
      state.camera.elevation = clamp(
        state.camera.elevation + dy * 0.006 * state.camera.orbitSpeed,
        -0.12,
        1.18
      );
      state.needsRender = true;
    }
  });
  viewerCanvas.addEventListener("pointerup", (event) => {
    if (!state.camera.moved && state.room.shape === "box" && !state.room.placingWindow) {
      const sliceOpening = state.room.pointerSliceCapOpeningId
        ? state.slice.capOpenings?.find((item) => item.id === state.room.pointerSliceCapOpeningId)
        : null;
      const opening = state.room.pointerOpeningId
        ? state.room.boxOpenings.find((item) => item.id === state.room.pointerOpeningId)
        : null;
      if (sliceOpening) {
        selectSliceCapOpening(sliceOpening, event);
      } else if (opening) {
        selectBoxWindowOpening(opening, event);
      } else if (state.room.pointerChamferHit) {
        selectChamfer(state.room.pointerChamferHit, event);
      } else if (state.room.pointerSliceCapHit) {
        selectSliceCapSurface(state.room.pointerSliceCapHit, event);
      } else if (state.room.pointerWallHit) {
        selectBoxWall(state.room.pointerWallHit, event);
      } else if (state.room.pointerMissingWallHit) {
        selectMissingBoxWall(state.room.pointerMissingWallHit, event);
      } else {
        state.room.selectedSurface = null;
        state.room.selectedMissingSurface = null;
        state.room.selectedSliceCap = false;
        state.room.selectedSliceCapOpeningId = null;
        state.room.selectedChamferId = null;
        state.room.hoverSurface = null;
        state.room.hoverMissingSurface = null;
        state.room.hoverSliceCap = false;
        state.room.hoverChamferId = null;
        state.room.selectedBoxOpeningId = null;
        hideWallWindowPopover();
        makeRoom();
      }
    }
    if (
      !state.camera.moved &&
      state.room.shape === "sphere" &&
      !state.room.placingOpening &&
      !state.room.openingDragActive
    ) {
      const sliceOpening = state.room.pointerSliceCapOpeningId
        ? state.slice.capOpenings?.find((item) => item.id === state.room.pointerSliceCapOpeningId)
        : null;
      const opening = state.room.pointerSphereOpeningId
        ? state.room.openings.find((item) => item.id === state.room.pointerSphereOpeningId)
        : null;
      if (sliceOpening) {
        selectSliceCapOpening(sliceOpening, event);
      } else if (state.room.pointerSliceCapHit) {
        selectSliceCapSurface(state.room.pointerSliceCapHit, event);
      } else if (opening) {
        selectSphereOpening(opening, event);
      } else if (state.room.pointerSphereDirection) {
        selectSphereSurface(state.room.pointerSphereDirection, event);
      } else {
        state.room.selectedOpeningId = null;
        state.room.selectedSliceCap = false;
        state.room.selectedSliceCapOpeningId = null;
        state.room.hoverSliceCap = false;
        state.room.draftOpening = null;
        state.slice.draftCapOpening = null;
        hideWallWindowPopover();
        makeRoom();
      }
    }
    state.room.pointerWallHit = null;
    state.room.pointerMissingWallHit = null;
    state.room.pointerSliceCapHit = null;
    state.room.pointerChamferHit = null;
    state.room.pointerOpeningId = null;
    state.room.pointerSliceCapOpeningId = null;
    state.room.pointerSphereDirection = null;
    state.room.pointerSphereOpeningId = null;
    state.room.openingDragActive = false;
    state.room.placingSliceCapPatch = false;
    state.camera.dragging = false;
  });
  viewerCanvas.addEventListener("pointercancel", () => {
    state.room.openingDragActive = false;
    state.room.placingSliceCapPatch = false;
    state.camera.dragging = false;
    state.room.pointerWallHit = null;
    state.room.pointerMissingWallHit = null;
    state.room.pointerSliceCapHit = null;
    state.room.pointerChamferHit = null;
    state.room.pointerOpeningId = null;
    state.room.pointerSliceCapOpeningId = null;
    state.room.pointerSphereDirection = null;
    state.room.pointerSphereOpeningId = null;
  });
  viewerCanvas.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });
  viewerCanvas.addEventListener("wheel", (event) => {
    event.preventDefault();
    clearCameraViewPreset();
    state.camera.radius = clamp(
      state.camera.radius + Math.sign(event.deltaY) * 0.9 * state.camera.zoomSpeed,
      state.camera.orthographic ? 0.3 : 3,
      80
    );
    state.needsRender = true;
  });

  $$("[data-frame]").forEach((button) => {
    button.addEventListener("click", () => {
      setFramePreset(state.framePreset === button.dataset.frame ? null : button.dataset.frame);
    });
  });
  controls.dockFrame.addEventListener("click", resetFloatingPanelLayout);

  $$("[data-export-format]").forEach((button) => {
    button.addEventListener("click", () => {
      state.imageExport.format = button.dataset.exportFormat;
      $$("[data-export-format]").forEach((item) =>
        item.classList.toggle("active", item === button)
      );
    });
  });
  $$("[data-export-scale]").forEach((button) => {
    button.addEventListener("click", () => {
      state.imageExport.scale = Number(button.dataset.exportScale);
      $$("[data-export-scale]").forEach((item) =>
        item.classList.toggle("active", item === button)
      );
    });
  });
  $$("[data-export-dpi]").forEach((button) => {
    button.addEventListener("click", () => {
      state.imageExport.dpi = Number(button.dataset.exportDpi);
      $$("[data-export-dpi]").forEach((item) =>
        item.classList.toggle("active", item === button)
      );
    });
  });
  controls.exportLongEdge.addEventListener("input", (event) => {
    state.imageExport.longEdge = clamp(Number(event.target.value) || 1600, 1, 8192);
  });
  controls.exportPreview.addEventListener("click", () => {
    void exportPreviewImage();
  });
  controls.exportSvgLines.addEventListener("click", exportSceneSvgLines);
  controls.exportFbx.addEventListener("click", exportSceneFbx);
  controls.clearScene.addEventListener("click", () => {
    resetScene();
  });
  window.addEventListener("keydown", handleSceneKeydown);

  window.addEventListener("resize", () => {
    applyFrameLayout();
    renderGradientOverlay();
    state.needsRender = true;
  });
}

function animate(time) {
  const delta = Math.max(0.001, time - state.lastFrame);
  state.lastFrame = time;
  state.fps = state.fps * 0.88 + (1000 / delta) * 0.12;
  controls.fpsReadout.textContent = String(Math.round(state.fps));

  if (state.needsRender) {
    renderScene();
  }
  requestAnimationFrame(animate);
}

setupPanelChrome();
setupUndoCapture();
bindEvents();
applyUiTheme();
state.environment.texture = createDefaultEnvironmentTexture();
applyEnvironmentReflection();
applyLighting();
applyDisplaySettings();
readRoomControls();
fitCameraToRoom();
makeRoom();
syncControlsFromObject();
renderObjectList();
rebuildObjects();
updateRoomUi();
updateBackgroundUi();
updateLightingUi();
updateSceneAvailability();
applyFrameLayout();
updateSlicePlane();
requestAnimationFrame(animate);
