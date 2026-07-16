const BASE_WIDTH = 1920;
const BASE_HEIGHT = 1080;
const MIN_SCALE = 0.3;
const MAX_SCALE = 1.6;
const SCALE_STEP = 0.1;

const root = document.documentElement;
const app = document.querySelector("#app");
const insights = [...document.querySelectorAll(".insight")];
const toggleAllButton = document.querySelector("#toggleAll");
const fitButton = document.querySelector("#fitView");
const liveStatus = document.querySelector("#liveStatus");
const stage = document.querySelector("#stage");
const artwork = document.querySelector(".artwork");
const barAnimationLayer = document.querySelector("#barAnimationLayer");
const sunburstLayer = document.querySelector("#sunburstLayer");
const keywordClusters = [...document.querySelectorAll(".keyword-cluster")];
const titleParticles = document.querySelector("#titleParticles");

keywordClusters.forEach((cluster, index) => {
  cluster.style.setProperty("--keyword-delay", `${index * 0.14}s`);
});

function buildTitleParticles() {
  if (!titleParticles) return;

  const fragment = document.createDocumentFragment();
  const colors = ["#2381ff", "#65a8ff", "#d9ecff", "#195fd0", "#9dcbff"];

  for (let index = 0; index < 46; index += 1) {
    const particle = document.createElement("i");
    particle.className = "pixel-particle";

    const edge = index % 4;
    const progress = ((index * 37) % 101) / 100;
    const x = edge === 1 ? 218 : edge === 3 ? 0 : Math.round(progress * 218);
    const y = edge === 0 ? 0 : edge === 2 ? 218 : Math.round(progress * 218);

    particle.style.setProperty("--px", `${x}px`);
    particle.style.setProperty("--py", `${y}px`);
    const particleWidth = 3 + (index % 4);
    const particleHeight = index % 5 === 0 ? 3 : particleWidth;
    particle.style.setProperty("--particle-w", `${particleWidth}px`);
    particle.style.setProperty("--particle-h", `${particleHeight}px`);
    particle.style.setProperty("--particle-color", colors[index % colors.length]);
    particle.style.setProperty("--particle-duration", `${4.8 + (index % 7) * 0.44}s`);
    particle.style.setProperty("--particle-delay", `${-((index % 13) * 0.43)}s`);
    particle.style.setProperty("--particle-dx", `${((index * 29) % 73) - 36}px`);
    particle.style.setProperty("--particle-dy", `${-22 - ((index * 17) % 55)}px`);
    fragment.append(particle);
  }

  titleParticles.append(fragment);
}

const SUNBURST_CHARTS = [
  {
    label: "第一期旭日图",
    x: 7,
    y: 459,
    w: 261,
    h: 261,
    cx: 130.5,
    cy: 130.5,
    segments: [
      { src: "assets/sunburst-segment-01.png", dx: 23.483, dy: 32, w: 206.517, h: 201, range: [3.149493, 3.492907] },
      { src: "assets/sunburst-segment-02.png", dx: 14, dy: 17, w: 232, h: 232, range: [3.496503, 4.876443] },
      { src: "assets/sunburst-segment-03.png", dx: 0, dy: 0, w: 261, h: 261, range: [4.875893, 5.775378] },
      { src: "assets/sunburst-segment-04.png", dx: 30, dy: 30, w: 201, h: 201, range: [5.775177, Math.PI * 2] },
    ],
  },
  {
    label: "第二期旭日图",
    x: 243,
    y: 455,
    w: 274,
    h: 277.212,
    cx: 137,
    cy: 137,
    segments: [
      { src: "assets/sunburst-segment-05.png", dx: 31.838, dy: 31.838, w: 210.324, h: 210.324, range: [2.014398, 3.133371] },
      { src: "assets/sunburst-segment-06.png", dx: 0, dy: 0, w: 274, h: 277.212, range: [1.583271, 2.015361] },
      { src: "assets/sunburst-segment-07.png", dx: 31.838, dy: 31.838, w: 210.324, h: 210.324, range: [0.785398, 1.583238] },
      { src: "assets/sunburst-segment-08.png", dx: 31.838, dy: 32, w: 210.672, h: 210.324, range: [0, 0.785398] },
    ],
  },
  {
    label: "第三期旭日图",
    x: 485.527,
    y: 478,
    w: 226.859,
    h: 226.859,
    cx: 113.43,
    cy: 113.43,
    segments: [
      { src: "assets/sunburst-segment-09.png", dx: 12.956, dy: 17.38, w: 196.524, h: 192.098, range: [3.13853, 3.597203] },
      { src: "assets/sunburst-segment-10.png", dx: 0, dy: 0, w: 226.859, h: 226.859, range: [3.598008, 5.256769] },
      { src: "assets/sunburst-segment-11.png", dx: 13.723, dy: 13.721, w: 199.416, h: 199.416, range: [5.257047, 5.649442] },
      { src: "assets/sunburst-segment-12.png", dx: 13.723, dy: 13.721, w: 199.416, h: 199.416, range: [5.648583, Math.PI * 2] },
    ],
  },
  {
    label: "第四期旭日图",
    x: 712,
    y: 464,
    w: 257,
    h: 257,
    cx: 129,
    cy: 128,
    segments: [
      { src: "assets/sunburst-segment-13.png", dx: 0, dy: 0, w: 257, h: 257, range: [2.320206, 2.742187] },
      { src: "assets/sunburst-segment-14.png", dx: 24, dy: 23, w: 210, h: 210, range: [2.741597, 3.136614] },
      { src: "assets/sunburst-segment-15.png", dx: 24, dy: 23, w: 210, h: 214.938, range: [1.199253, 2.319704] },
      { src: "assets/sunburst-segment-16.png", dx: 24, dy: 23, w: 210, h: 210, range: [0, 1.199607] },
    ],
  },
  {
    label: "第五期旭日图",
    x: 918,
    y: 449,
    w: 285,
    h: 285,
    cx: 142.5,
    cy: 142.5,
    segments: [
      { src: "assets/sunburst-segment-17.png", dx: 40.483, dy: 43.918, w: 200.599, h: 196.23, range: [3.13853, 3.597203] },
      { src: "assets/sunburst-segment-18.png", dx: 27.098, dy: 26.164, w: 231.738, h: 231.738, range: [3.598008, 5.256769] },
      { src: "assets/sunburst-segment-19.png", dx: 0, dy: 0, w: 285, h: 285, range: [5.258106, 5.647664] },
      { src: "assets/sunburst-segment-20.png", dx: 41.115, dy: 40.18, w: 203.705, h: 203.705, range: [5.648583, Math.PI * 2] },
    ],
  },
  {
    label: "第六期旭日图",
    x: 1172,
    y: 459,
    w: 265,
    h: 265,
    cx: 132.5,
    cy: 132.5,
    segments: [
      { src: "assets/sunburst-segment-21.png", dx: 26.406, dy: 27.349, w: 212.189, h: 212.189, range: [2.508546, 3.140006] },
      { src: "assets/sunburst-segment-22.png", dx: 42.438, dy: 42.438, w: 181.068, h: 184.746, range: [1.276399, 2.507904] },
      { src: "assets/sunburst-segment-23.png", dx: 0, dy: 0, w: 265, h: 265, range: [0.831247, 1.277353] },
      { src: "assets/sunburst-segment-24.png", dx: 30.178, dy: 30.178, w: 208.136, h: 205.587, range: [0, 0.832522] },
    ],
  },
  {
    label: "第七期旭日图",
    compositeSrc: "assets/sunburst-complete-07-reference-v12.png",
    x: 1377,
    y: 437,
    w: 305,
    h: 307.513,
    cx: 152.5,
    cy: 155.013,
    segments: [
      { src: "assets/sunburst-segment-25.png", dx: 44.481, dy: 48.527, w: 213.515, h: 210, range: [3.131944, 3.578686] },
      { src: "assets/sunburst-segment-26.png", dx: 28.996, dy: 29.527, w: 248, h: 248, range: [3.578681, 4.609416] },
      { src: "assets/sunburst-segment-27.png", dx: 0, dy: 0, w: 305, h: 307.513, range: [4.613591, 5.271225] },
      { src: "assets/sunburst-segment-28.png", dx: 43.996, dy: 44.527, w: 218, h: 218, range: [5.266423, Math.PI * 2] },
    ],
  },
  {
    label: "第八期旭日图",
    x: 1625,
    y: 448,
    w: 289,
    h: 289,
    cx: 144.5,
    cy: 144.5,
    segments: [
      { src: "assets/sunburst-segment-29.png", dx: 45.482, dy: 45.482, w: 198.984, h: 198.984, range: [Math.PI * 2 - 3.588368, Math.PI * 2 - 3.13364] },
      { src: "assets/sunburst-segment-30.png", dx: 27.479, dy: 27.479, w: 234.99, h: 234.99, range: [Math.PI * 2 - 5.151503, Math.PI * 2 - 3.580707] },
      { src: "assets/sunburst-segment-31.png", dx: 0, dy: 0, w: 289, h: 289, range: [Math.PI * 2 - 5.443646, Math.PI * 2 - 5.153677] },
      { src: "assets/sunburst-segment-32.png", dx: 41.692, dy: 41.692, w: 206.564, h: 206.564, range: [0, 0.840028] },
    ],
  },
];

const BAR_MASKS = [
  // 第一阶段：时间轴上方 / 下方
  { x: 459, y: 226, w: 27, h: 366, direction: "up", stage: 0, order: 0 },
  { x: 413, y: 348, w: 27, h: 244, direction: "up", stage: 0, order: 1 },
  { x: 366, y: 470, w: 27, h: 122, direction: "up", stage: 0, order: 2 },
  { x: 320, y: 470, w: 27, h: 122, direction: "up", stage: 0, order: 3 },
  { x: 275, y: 470, w: 27, h: 122, direction: "up", stage: 0, order: 4 },
  { x: 35, y: 592, w: 27, h: 244, direction: "down", stage: 0, order: 0 },
  { x: 95, y: 592, w: 27, h: 367, direction: "down", stage: 0, order: 1 },
  { x: 155, y: 592, w: 27, h: 122, direction: "down", stage: 0, order: 2 },
  { x: 213, y: 592, w: 27, h: 122, direction: "down", stage: 0, order: 3 },

  // 第二阶段
  { x: 920, y: 451, w: 27, h: 141, direction: "up", stage: 1, order: 0 },
  { x: 857, y: 213, w: 27, h: 379, direction: "up", stage: 1, order: 1 },
  { x: 797, y: 100, w: 27, h: 492, direction: "up", stage: 1, order: 2 },
  { x: 736, y: 0, w: 27, h: 592, direction: "up", stage: 1, order: 3 },
  { x: 503, y: 592, w: 27, h: 347, direction: "down", stage: 1, order: 0 },
  { x: 560, y: 592, w: 27, h: 258, direction: "down", stage: 1, order: 1 },
  { x: 617, y: 592, w: 27, h: 248, direction: "down", stage: 1, order: 2 },
  { x: 673, y: 592, w: 27, h: 123, direction: "down", stage: 1, order: 3 },

  // 第三阶段
  { x: 1382, y: 0, w: 27, h: 592, direction: "up", stage: 2, order: 0 },
  { x: 1335, y: 445, w: 27, h: 148, direction: "up", stage: 2, order: 1 },
  { x: 1289, y: 445, w: 27, h: 148, direction: "up", stage: 2, order: 2 },
  { x: 1243, y: 445, w: 27, h: 148, direction: "up", stage: 2, order: 3 },
  { x: 1198, y: 445, w: 27, h: 148, direction: "up", stage: 2, order: 4 },
  { x: 963, y: 592, w: 27, h: 488, direction: "down", stage: 2, order: 0 },
  { x: 1022, y: 592, w: 27, h: 367, direction: "down", stage: 2, order: 1 },
  { x: 1080, y: 592, w: 27, h: 367, direction: "down", stage: 2, order: 2 },
  { x: 1138, y: 592, w: 27, h: 122, direction: "down", stage: 2, order: 3 },

  // 第四阶段
  { x: 1845, y: 345, w: 28, h: 247, direction: "up", stage: 3, order: 0 },
  { x: 1758, y: 471, w: 28, h: 121, direction: "up", stage: 3, order: 1 },
  { x: 1670, y: 471, w: 28, h: 122, direction: "up", stage: 3, order: 2 },
  { x: 1425, y: 592, w: 27, h: 366, direction: "down", stage: 3, order: 0 },
  { x: 1483, y: 592, w: 27, h: 122, direction: "down", stage: 3, order: 1 },
  { x: 1542, y: 592, w: 27, h: 122, direction: "down", stage: 3, order: 2 },
  { x: 1600, y: 592, w: 27, h: 122, direction: "down", stage: 3, order: 3 },
];

let currentScale = 1;
let autoFit = true;

function clearSunburst(chart) {
  const active = chart.querySelector(".sunburst-segment.is-active");
  if (active) active.classList.remove("is-active");
  chart.dataset.activeSegment = "";
}

function activateSunburst(chart, index) {
  if (chart.dataset.activeSegment === String(index)) return;
  clearSunburst(chart);
  const segment = chart.querySelector(`[data-segment="${index}"]`);
  if (!segment) return;
  segment.classList.add("is-active");
  chart.dataset.activeSegment = String(index);
}

function buildSunbursts() {
  const fragment = document.createDocumentFragment();
  const targets = [];

  SUNBURST_CHARTS.forEach((config, chartIndex) => {
    const chart = document.createElement("div");
    chart.className = "sunburst-chart";
    chart.tabIndex = 0;
    chart.setAttribute("role", "img");
    chart.setAttribute("aria-label", `${config.label}，包含四个可悬停放大的扇形`);
    chart.style.setProperty("--x", `${config.x}px`);
    chart.style.setProperty("--y", `${config.y}px`);
    chart.style.setProperty("--w", `${config.w}px`);
    chart.style.setProperty("--h", `${config.h}px`);
    chart.style.setProperty("--origin-x", `${config.cx}px`);
    chart.style.setProperty("--origin-y", `${config.cy}px`);
    chart.style.setProperty("--chart-delay", `${0.08 + chartIndex * 0.08}s`);

    const composite = document.createElement("img");
    composite.className = "sunburst-composite";
    composite.alt = "";
    composite.draggable = false;
    composite.src = config.compositeSrc || `assets/sunburst-complete-${String(chartIndex + 1).padStart(2, "0")}.png`;
    chart.append(composite);

    const ranges = config.segments.map((item, index) => {
      const segment = document.createElement("span");
      segment.className = "sunburst-segment";
      segment.dataset.segment = String(index);
      segment.style.setProperty("--x", `${item.dx}px`);
      segment.style.setProperty("--y", `${item.dy}px`);
      segment.style.setProperty("--w", `${item.w}px`);
      segment.style.setProperty("--h", `${item.h}px`);

      const image = document.createElement("img");
      image.alt = "";
      image.draggable = false;
      image.src = item.src;
      segment.append(image);
      chart.append(segment);
      return item.range;
    });

    chart.addEventListener("focus", () => activateSunburst(chart, 0));
    chart.addEventListener("blur", () => clearSunburst(chart));
    chart.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const current = Number(chart.dataset.activeSegment || 0);
      const direction = event.key === "ArrowRight" ? 1 : -1;
      activateSunburst(chart, (current + direction + config.segments.length) % config.segments.length);
    });

    targets.push({ chart, config, ranges });
    fragment.append(chart);
  });

  sunburstLayer.append(fragment);

  artwork.addEventListener("pointermove", (event) => {
    if (event.target instanceof Element && event.target.closest(".insight, .keyword-cluster, .toolbar")) {
      targets.forEach(({ chart }) => clearSunburst(chart));
      return;
    }

    const rect = artwork.getBoundingClientRect();
    const artworkX = ((event.clientX - rect.left) / rect.width) * BASE_WIDTH;
    const artworkY = ((event.clientY - rect.top) / rect.height) * BASE_HEIGHT;
    let activeTarget = null;

    for (const target of targets) {
      const { chart, config, ranges } = target;
      const localX = artworkX - config.x;
      const localY = artworkY - config.y;
      const distance = Math.hypot(localX - config.cx, localY - config.cy);
      const outerRadius = Math.max(config.cx, config.w - config.cx, config.cy, config.h - config.cy);
      if (distance < 34 || distance > outerRadius) continue;

      let pointerAngle = Math.atan2(localY - config.cy, localX - config.cx);
      if (pointerAngle < 0) pointerAngle += Math.PI * 2;
      const activeIndex = ranges.findIndex(([start, end]) => pointerAngle >= start && pointerAngle <= end);
      if (activeIndex < 0) continue;

      activeTarget = { chart, activeIndex };
      break;
    }

    targets.forEach(({ chart }) => {
      if (chart === activeTarget?.chart) activateSunburst(chart, activeTarget.activeIndex);
      else clearSunburst(chart);
    });
  });

  artwork.addEventListener("pointerleave", () => {
    targets.forEach(({ chart }) => clearSunburst(chart));
  });
}

function buildBarAnimation() {
  const fragment = document.createDocumentFragment();

  BAR_MASKS.forEach((bar) => {
    const mask = document.createElement("span");
    mask.className = `bar-mask bar-mask--${bar.direction}`;
    mask.style.setProperty("--x", `${bar.x - 1}px`);
    mask.style.setProperty("--y", `${bar.y}px`);
    mask.style.setProperty("--w", `${bar.w}px`);
    mask.style.setProperty("--h", `${bar.h}px`);
    mask.style.setProperty("--delay", `${(0.08 + (bar.x / BASE_WIDTH) * 0.56).toFixed(3)}s`);
    fragment.append(mask);
  });

  barAnimationLayer.append(fragment);
}

function startVisualAnimation() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      stage.classList.add("bars-animate", "sunbursts-animate");

      if (reduceMotion) {
        stage.classList.add("keywords-ready");
        return;
      }

      window.setTimeout(() => {
        stage.classList.add("keywords-animate");
      }, 1600);

      window.setTimeout(() => {
        stage.classList.remove("keywords-animate");
        stage.classList.add("keywords-ready");
      }, 2780);
    });
  });
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function setScale(nextScale, { preserveCenter = true } = {}) {
  const oldScale = currentScale;
  const centerX = app.scrollLeft + app.clientWidth / 2;
  const centerY = app.scrollTop + app.clientHeight / 2;

  currentScale = clamp(Number(nextScale.toFixed(3)), MIN_SCALE, MAX_SCALE);
  root.style.setProperty("--scale", currentScale);

  if (preserveCenter && oldScale > 0) {
    requestAnimationFrame(() => {
      const ratio = currentScale / oldScale;
      app.scrollLeft = centerX * ratio - app.clientWidth / 2;
      app.scrollTop = centerY * ratio - app.clientHeight / 2;
    });
  }

  fitButton.textContent = autoFit ? "适合窗口" : `${Math.round(currentScale * 100)}%`;
  fitButton.classList.toggle("is-active", autoFit);
}

function fitToWindow() {
  autoFit = true;
  const horizontalPadding = 24;
  const verticalPadding = 24;
  const availableWidth = Math.max(320, window.innerWidth - horizontalPadding);
  const availableHeight = Math.max(240, window.innerHeight - verticalPadding);
  setScale(Math.min(availableWidth / BASE_WIDTH, availableHeight / BASE_HEIGHT), {
    preserveCenter: false,
  });
  requestAnimationFrame(() => {
    app.scrollLeft = 0;
    app.scrollTop = 0;
  });
}

function updateAllButton() {
  const allOpen = insights.every((item) => item.classList.contains("is-open"));
  toggleAllButton.textContent = allOpen ? "全部收起" : "全部展开";
  toggleAllButton.classList.toggle("is-active", allOpen);
}

function setInsight(item, shouldOpen, { returnFocus = false } = {}) {
  const trigger = item.querySelector(".insight-trigger");
  const content = item.querySelector(".insight-content");
  const close = item.querySelector(".insight-close");

  item.classList.toggle("is-open", shouldOpen);
  trigger.setAttribute("aria-expanded", String(shouldOpen));
  content.setAttribute("aria-hidden", String(!shouldOpen));

  const stageNumber = item.dataset.insight;
  liveStatus.textContent = `第${stageNumber}阶段解读已${shouldOpen ? "展开" : "收起"}`;

  if (shouldOpen) {
    close.focus({ preventScroll: true });
  } else if (returnFocus) {
    trigger.focus({ preventScroll: true });
  }

  updateAllButton();
}

insights.forEach((item) => {
  const trigger = item.querySelector(".insight-trigger");
  const close = item.querySelector(".insight-close");

  trigger.addEventListener("click", () => {
    setInsight(item, !item.classList.contains("is-open"));
  });
  close.addEventListener("click", () => setInsight(item, false, { returnFocus: true }));
});

toggleAllButton.addEventListener("click", () => {
  const shouldOpen = !insights.every((item) => item.classList.contains("is-open"));
  insights.forEach((item) => setInsight(item, shouldOpen));
  toggleAllButton.focus({ preventScroll: true });
  liveStatus.textContent = shouldOpen ? "全部阶段解读已展开" : "全部阶段解读已收起";
});

document.querySelector("#zoomIn").addEventListener("click", () => {
  autoFit = false;
  setScale(currentScale + SCALE_STEP);
});

document.querySelector("#zoomOut").addEventListener("click", () => {
  autoFit = false;
  setScale(currentScale - SCALE_STEP);
});

fitButton.addEventListener("click", fitToWindow);

document.querySelector("#fullscreen").addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch {
    liveStatus.textContent = "当前浏览器未允许进入全屏";
  }
});

app.addEventListener(
  "wheel",
  (event) => {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    autoFit = false;
    setScale(currentScale + (event.deltaY < 0 ? SCALE_STEP : -SCALE_STEP));
  },
  { passive: false },
);

window.addEventListener("keydown", (event) => {
  const tag = event.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  if (event.key === "Escape") {
    const opened = insights.filter((item) => item.classList.contains("is-open"));
    opened.forEach((item) => setInsight(item, false));
    if (opened.length) liveStatus.textContent = "阶段解读已收起";
  }

  if (event.key === "+" || event.key === "=") {
    autoFit = false;
    setScale(currentScale + SCALE_STEP);
  }

  if (event.key === "-") {
    autoFit = false;
    setScale(currentScale - SCALE_STEP);
  }

  if (event.key === "0") fitToWindow();
});

window.addEventListener("resize", () => {
  if (autoFit) fitToWindow();
});

document.addEventListener("fullscreenchange", () => {
  if (autoFit) fitToWindow();
  document.querySelector("#fullscreen").textContent = document.fullscreenElement ? "退出全屏" : "全屏";
});

buildTitleParticles();
buildSunbursts();
buildBarAnimation();
fitToWindow();
updateAllButton();

if (artwork.complete) {
  startVisualAnimation();
} else {
  artwork.addEventListener("load", startVisualAnimation, { once: true });
}
