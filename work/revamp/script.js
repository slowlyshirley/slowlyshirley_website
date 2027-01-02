const MAP_WIDTH = 2752;
const MAP_HEIGHT = 1536;
const MAX_SCALE = 1.6;
const DEFAULT_ZOOM_INDEX = 3;
const DEFAULT_FOCUS = { x: 1388, y: 818 };

const resources = {
  prep: {
    title: "備課資源",
    items: ["教學進度表", "單元教學一覽表", "單元教學教具一覽表", "教學調適建議", "勘誤表"],
  },
  teaching: {
    title: "教學資源",
    items: [
      "第一冊",
      "第二冊",
      "第三冊",
      "第四冊",
      "課本練習電子檔",
      "教學簡報",
      "閱讀語基",
      "實用寫作",
      "命題寫作",
      "文化及文學知識",
      "教師用書附錄",
      "多媒體教學連結",
    ],
  },
  suggested: {
    title: "建議篇章教學資源",
    items: [
      "高中建議篇章必讀筆記",
      "教學簡報",
      "Google表單練習",
      "Kahoot互動課堂教材",
      "教師用書附錄",
      "試題庫",
      "高中建議篇章銜接手冊",
      "邊讀邊想工作紙",
      "課文結構工作紙",
      "課本練習電子檔",
      "高中建議篇章",
    ],
  },
  assessment: {
    title: "評估資源",
    items: [
      "單元評估 - 閱讀及寫作單元",
      "應試教學簡報及短片",
      "模擬試卷",
      "文憑試題目分析",
      "單元評估 - 實用寫作單元（2025年版及2023年版）",
      "校本評核",
      "評估資源庫（word檔版本）",
    ],
  },
  culture: {
    title: "文化文學品德情意",
    items: ["試題庫", "文化文學專題探究工作紙"],
  },
  "question-bank": {
    title: "試題庫",
    items: [
      "【2025年新增】文憑試歷屆白話文考材與語基訓練集",
      "公開試考材試題庫",
      "文化及文學知識",
      "建議篇章",
      "評估資源庫（word檔版本）",
      "篇章庫",
      "模擬試卷",
    ],
  },
  elearning: {
    title: "電子學習區",
    items: [
      "電子書",
      "中史通",
      "多媒體教學連結",
      "評估資源庫",
      "校本評核（短片）",
      "3D / AR模型",
      "VR教學資源",
      "應試教學短片",
      "短片（語文基礎知識、文化、歷史、文學）",
      "Google表單練習",
      "Kahoot互動課堂教材",
    ],
  },
  "elearning-taxi": {
    title: "電子學習區",
    items: [
      "電子書",
      "中史通",
      "多媒體教學連結",
      "評估資源庫",
      "校本評核（短片）",
      "3D / AR模型",
      "VR教學資源",
      "應試教學短片",
      "短片（語文基礎知識、文化、歷史、文學）",
      "Google表單練習",
      "Kahoot互動課堂教材",
    ],
  },
};

const viewport = document.getElementById("mapViewport");
const canvas = document.getElementById("mapCanvas");
const zoomIn = document.getElementById("zoomIn");
const zoomOut = document.getElementById("zoomOut");
const menu = document.getElementById("resourceMenu");
const menuTitle = document.getElementById("menuTitle");
const menuItems = document.getElementById("menuItems");
const menuClose = document.getElementById("menuClose");
const entries = document.querySelectorAll(".interactive-entry");

const state = {
  minScale: 1,
  scale: 1,
  zoomLevels: [],
  zoomIndex: DEFAULT_ZOOM_INDEX,
  x: 0,
  y: 0,
  dragging: false,
  pointerId: null,
  startX: 0,
  startY: 0,
  originX: 0,
  originY: 0,
  initialized: false,
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getBounds(scale = state.scale) {
  const rect = viewport.getBoundingClientRect();
  const scaledWidth = MAP_WIDTH * scale;
  const scaledHeight = MAP_HEIGHT * scale;

  return {
    minX: Math.min(0, rect.width - scaledWidth),
    maxX: Math.max(0, (rect.width - scaledWidth) / 2),
    minY: Math.min(0, rect.height - scaledHeight),
    maxY: Math.max(0, (rect.height - scaledHeight) / 2),
    rect,
    scaledWidth,
    scaledHeight,
  };
}

function clampPan() {
  const bounds = getBounds();

  if (bounds.scaledWidth <= bounds.rect.width) {
    state.x = (bounds.rect.width - bounds.scaledWidth) / 2;
  } else {
    state.x = clamp(state.x, bounds.minX, 0);
  }

  if (bounds.scaledHeight <= bounds.rect.height) {
    state.y = (bounds.rect.height - bounds.scaledHeight) / 2;
  } else {
    state.y = clamp(state.y, bounds.minY, 0);
  }
}

function renderMap() {
  clampPan();
  canvas.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) scale(${state.scale})`;
  zoomOut.disabled = state.zoomIndex <= 0;
  zoomIn.disabled = state.zoomIndex >= state.zoomLevels.length - 1;
}

function setZoomIndex(nextIndex, centerX, centerY) {
  if (!state.zoomLevels.length) return;

  const rect = viewport.getBoundingClientRect();
  const oldScale = state.scale;
  const zoomIndex = clamp(nextIndex, 0, state.zoomLevels.length - 1);
  const scale = state.zoomLevels[zoomIndex];
  const anchorX = centerX ?? rect.width / 2;
  const anchorY = centerY ?? rect.height / 2;
  const mapX = (anchorX - state.x) / oldScale;
  const mapY = (anchorY - state.y) / oldScale;

  state.zoomIndex = zoomIndex;
  state.scale = scale;
  state.x = anchorX - mapX * scale;
  state.y = anchorY - mapY * scale;
  renderMap();
}

function getZoomLevels(fitScale) {
  const defaultScale = clamp(fitScale * 2.236, fitScale, MAX_SCALE);
  const zoomOutStep = (defaultScale - fitScale) / DEFAULT_ZOOM_INDEX;
  const zoomInStep = (MAX_SCALE - defaultScale) / DEFAULT_ZOOM_INDEX;

  return [
    fitScale,
    fitScale + zoomOutStep,
    fitScale + zoomOutStep * 2,
    defaultScale,
    defaultScale + zoomInStep,
    defaultScale + zoomInStep * 2,
    MAX_SCALE,
  ];
}

function centerOnDefaultFocus() {
  const rect = viewport.getBoundingClientRect();
  state.x = rect.width / 2 - DEFAULT_FOCUS.x * state.scale;
  state.y = rect.height / 2 - DEFAULT_FOCUS.y * state.scale;
  renderMap();
}

function refreshZoomLevels() {
  const rect = viewport.getBoundingClientRect();
  const oldScale = state.scale;
  const focusX = oldScale ? (rect.width / 2 - state.x) / oldScale : DEFAULT_FOCUS.x;
  const focusY = oldScale ? (rect.height / 2 - state.y) / oldScale : DEFAULT_FOCUS.y;

  state.minScale = Math.max(rect.width / MAP_WIDTH, rect.height / MAP_HEIGHT);
  state.zoomLevels = getZoomLevels(state.minScale);

  if (!state.initialized) {
    state.zoomIndex = DEFAULT_ZOOM_INDEX;
    state.scale = state.zoomLevels[state.zoomIndex];
    state.initialized = true;
    centerOnDefaultFocus();
    return;
  }

  state.zoomIndex = clamp(state.zoomIndex, 0, state.zoomLevels.length - 1);
  state.scale = state.zoomLevels[state.zoomIndex];
  state.x = rect.width / 2 - focusX * state.scale;
  state.y = rect.height / 2 - focusY * state.scale;
  renderMap();
}

function openMenu(entryKey) {
  const resource = resources[entryKey];
  if (!resource) return;

  menuTitle.textContent = resource.title;
  menuItems.innerHTML = resource.items
    .map((item) => `<li><button type="button" aria-label="${item}">${item}</button></li>`)
    .join("");

  menu.classList.add("is-open");
  menu.setAttribute("aria-hidden", "false");
}

function closeMenu() {
  menu.classList.remove("is-open");
  menu.setAttribute("aria-hidden", "true");
}

entries.forEach((entry) => {
  entry.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
  });

  entry.addEventListener("click", (event) => {
    event.stopPropagation();
    openMenu(entry.dataset.entry);
  });
});

menuItems.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  event.stopPropagation();
  for (const item of menuItems.querySelectorAll("li")) {
    item.classList.toggle("is-active", item.contains(button));
  }
});

zoomIn.addEventListener("click", () => setZoomIndex(state.zoomIndex + 1));
zoomOut.addEventListener("click", () => setZoomIndex(state.zoomIndex - 1));
menuClose.addEventListener("click", closeMenu);

viewport.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 && event.pointerType === "mouse") return;
  state.dragging = true;
  state.pointerId = event.pointerId;
  state.startX = event.clientX;
  state.startY = event.clientY;
  state.originX = state.x;
  state.originY = state.y;
  viewport.classList.add("is-dragging");
  viewport.setPointerCapture(event.pointerId);
});

viewport.addEventListener("pointermove", (event) => {
  if (!state.dragging || state.pointerId !== event.pointerId) return;
  state.x = state.originX + event.clientX - state.startX;
  state.y = state.originY + event.clientY - state.startY;
  renderMap();
});

function endDrag(event) {
  if (state.pointerId !== event.pointerId) return;
  state.dragging = false;
  state.pointerId = null;
  viewport.classList.remove("is-dragging");
  if (viewport.hasPointerCapture(event.pointerId)) {
    viewport.releasePointerCapture(event.pointerId);
  }
}

viewport.addEventListener("pointerup", endDrag);
viewport.addEventListener("pointercancel", endDrag);
viewport.addEventListener("lostpointercapture", () => {
  state.dragging = false;
  viewport.classList.remove("is-dragging");
});

document.addEventListener("pointerdown", (event) => {
  const clickedMenu = menu.contains(event.target);
  const clickedEntry = event.target.closest?.(".interactive-entry");
  if (!clickedMenu && !clickedEntry && menu.classList.contains("is-open")) {
    closeMenu();
  }
});

window.addEventListener("resize", refreshZoomLevels);

refreshZoomLevels();
