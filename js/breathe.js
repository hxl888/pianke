import { createAudioContext, ensureRunning, createSoftBed } from "./audio.js";

const MODES = {
  relax: {
    label: "放松",
    short: "4-4-6",
    blurb: "呼气略长，日常紧绷、肩膀发硬时用。",
    phases: [
      { name: "吸气", seconds: 4, scale: 1.15, fill: 1 },
      { name: "停留", seconds: 4, scale: 1.15, fill: 1 },
      { name: "呼气", seconds: 6, scale: 0.68, fill: 0 },
    ],
  },
  box: {
    label: "盒式",
    short: "4-4-4-4",
    blurb: "四拍均匀像画方框，思路乱时用来稳住节奏。",
    phases: [
      { name: "吸气", seconds: 4, scale: 1.12, fill: 1 },
      { name: "停留", seconds: 4, scale: 1.12, fill: 1 },
      { name: "呼气", seconds: 4, scale: 0.7, fill: 0 },
      { name: "停留", seconds: 4, scale: 0.7, fill: 0 },
    ],
  },
  sleep: {
    label: "睡前",
    short: "4-7-8",
    blurb: "经典 4-7-8；若头晕立刻停，改回放松或安神。",
    phases: [
      { name: "吸气", seconds: 4, scale: 1.1, fill: 1 },
      { name: "停留", seconds: 7, scale: 1.1, fill: 1 },
      { name: "呼气", seconds: 8, scale: 0.65, fill: 0 },
    ],
  },
  energize: {
    label: "提神",
    short: "3-1-3",
    blurb: "吸得稍短、节奏更利落，午后发沉时轻轻提气。",
    phases: [
      { name: "吸气", seconds: 3, scale: 1.18, fill: 1 },
      { name: "停留", seconds: 1, scale: 1.18, fill: 1 },
      { name: "呼气", seconds: 3, scale: 0.72, fill: 0 },
    ],
  },
  calm: {
    label: "安神",
    short: "4-2-8",
    blurb: "呼气拉得很长，情绪上头时用，比放松更沉一点。",
    phases: [
      { name: "吸气", seconds: 4, scale: 1.12, fill: 1 },
      { name: "停留", seconds: 2, scale: 1.12, fill: 1 },
      { name: "呼气", seconds: 8, scale: 0.62, fill: 0 },
    ],
  },
  walk: {
    label: "漫步",
    short: "3-1-3-1",
    blurb: "像走路步频，站着或踱步时跟着数拍。",
    phases: [
      { name: "吸气", seconds: 3, scale: 1.1, fill: 1 },
      { name: "停留", seconds: 1, scale: 1.1, fill: 1 },
      { name: "呼气", seconds: 3, scale: 0.72, fill: 0 },
      { name: "停留", seconds: 1, scale: 0.72, fill: 0 },
    ],
  },
};

const SCENES = {
  night: {
    label: "夜幕",
    blurb: "深蓝夜色，低声虫鸣，适合慢慢放下。",
    bed: "night",
    soundLabel: "夜虫",
    form: "orb",
  },
  dawn: {
    label: "黎明",
    blurb: "暖金晨光，轻鸟鸣，适合醒来后第一口气。",
    bed: "dawn",
    soundLabel: "晨鸟",
    form: "halo",
  },
  ocean: {
    label: "海面",
    blurb: "远浪起伏，青绿水色，跟着潮汐开合。",
    bed: "ocean",
    soundLabel: "海浪",
    form: "wave",
  },
  forest: {
    label: "林间",
    blurb: "溪声与绿意，双叶形态像肺叶轻轻开合。",
    bed: "forest",
    soundLabel: "溪流",
    form: "lungs",
  },
  candle: {
    label: "烛火",
    blurb: "暖琥珀光晕，微弱火声，适合睡前安神。",
    bed: "candle",
    soundLabel: "烛火",
    form: "pulse",
  },
  void: {
    label: "虚空",
    blurb: "极简暗场，柔噪底，减少视觉干扰。",
    bed: "void",
    soundLabel: "柔噪",
    form: "bar",
  },
  rain: {
    label: "雨窗",
    blurb: "凉灰蓝窗边，细雨声，适合安静待着。",
    bed: "rain",
    soundLabel: "细雨",
    form: "halo",
  },
};

const FORMS = {
  orb: "光球",
  halo: "光环",
  bar: "长条",
  lungs: "双叶",
  wave: "波纹",
  square: "方径",
  pulse: "微粒",
};

const params = new URLSearchParams(location.search);

let mode = MODES[params.get("mode")] ? params.get("mode") : "relax";
let scene = SCENES[params.get("scene")] ? params.get("scene") : "night";
let form = FORMS[params.get("form")]
  ? params.get("form")
  : SCENES[scene].form;
let durationMin = [1, 3, 5].includes(Number(params.get("min")))
  ? Number(params.get("min"))
  : 1;

let running = false;
let soundOn = false;
let raf = 0;
let sessionEnd = 0;
let phaseIndex = 0;
let phaseStarted = 0;
let fromScale = 0.72;
let fromFill = 0;

let ctx = null;
let bed = null;
let bedKind = null;

const stage = document.getElementById("stage");
const phaseLabel = document.getElementById("phaseLabel");
const meta = document.getElementById("meta");
const startBtn = document.getElementById("startBtn");
const soundBtn = document.getElementById("soundBtn");
const modeBlurb = document.getElementById("modeBlurb");
const sceneBlurb = document.getElementById("sceneBlurb");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setChipGroup(root, attr, value) {
  root.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("is-active", c.dataset[attr] === String(value));
  });
}

function syncUrl() {
  const next = new URLSearchParams();
  next.set("mode", mode);
  next.set("scene", scene);
  next.set("form", form);
  next.set("min", String(durationMin));
  const qs = next.toString();
  history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
}

function applyScene() {
  document.body.dataset.scene = scene;
  stage.dataset.scene = scene;
  sceneBlurb.textContent = SCENES[scene].blurb;
  setChipGroup(document.getElementById("scenes"), "scene", scene);
  if (soundOn) updateSoundLabel();
}

function applyForm() {
  stage.dataset.form = form;
  setChipGroup(document.getElementById("forms"), "form", form);
}

function applyMode() {
  modeBlurb.textContent = MODES[mode].blurb;
  setChipGroup(document.getElementById("modes"), "mode", mode);
}

function statusText(extra) {
  if (extra) return extra;
  return `${SCENES[scene].label} · ${MODES[mode].label} ${MODES[mode].short} · ${durationMin} 分钟`;
}

function updateSoundLabel() {
  soundBtn.textContent = soundOn
    ? `声 · ${SCENES[scene].soundLabel}`
    : "声 · 关";
}

function setVisual(scale, fill, progress, _phaseIdx, phaseName) {
  const s = reduceMotion ? 0.9 : scale;
  const f = reduceMotion ? 0.55 : fill;
  const p = reduceMotion ? 0.5 : progress;

  stage.style.setProperty("--breath-scale", String(s));
  stage.style.setProperty("--breath-fill", String(f));
  stage.style.setProperty("--breath-progress", String(p));
  stage.dataset.phase = phaseName || "idle";

  // Square path follows phase: 吸气↑ · 顶停留→ · 呼气↓ · 底停留←
  let x = 0.5;
  let y = 0.5;
  if (phaseName === "吸气") {
    x = 0;
    y = 1 - p;
  } else if (phaseName === "呼气") {
    x = 1;
    y = p;
  } else if (phaseName === "停留") {
    if (f >= 0.5) {
      x = p;
      y = 0;
    } else {
      x = 1 - p;
      y = 1;
    }
  } else {
    x = 0;
    y = 1;
  }
  stage.style.setProperty("--box-x", `${x * 100}%`);
  stage.style.setProperty("--box-y", `${y * 100}%`);
}

async function ensureBed() {
  const want = SCENES[scene].bed;
  if (!ctx) ctx = createAudioContext();
  if (!bed || bedKind !== want) {
    if (bed) {
      try {
        bed.setLevel(0, 0.05);
        bed.stop();
      } catch (_) {
        /* */
      }
    }
    bed = createSoftBed(ctx, ctx.destination, want);
    bedKind = want;
  }
  await ensureRunning(ctx);
}

document.getElementById("scenes").addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-scene]");
  if (!btn || running) return;
  scene = btn.dataset.scene;
  form = SCENES[scene].form;
  applyScene();
  applyForm();
  meta.textContent = statusText();
  syncUrl();
  if (soundOn) {
    await ensureBed();
    bed.start();
    bed.setLevel(0.12);
    updateSoundLabel();
  }
});

document.getElementById("modes").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-mode]");
  if (!btn || running) return;
  mode = btn.dataset.mode;
  applyMode();
  if (mode === "box" && form !== "square") {
    form = "square";
    applyForm();
  }
  phaseLabel.textContent = "准备";
  stage.dataset.phase = "idle";
  meta.textContent = statusText();
  syncUrl();
});

document.getElementById("forms").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-form]");
  if (!btn || running) return;
  form = btn.dataset.form;
  applyForm();
  syncUrl();
});

document.getElementById("durations").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-min]");
  if (!btn || running) return;
  durationMin = Number(btn.dataset.min);
  setChipGroup(document.getElementById("durations"), "min", durationMin);
  meta.textContent = statusText();
  syncUrl();
});

soundBtn.addEventListener("click", async () => {
  soundOn = !soundOn;
  soundBtn.setAttribute("aria-pressed", String(soundOn));
  updateSoundLabel();
  if (soundOn) {
    await ensureBed();
    bed.start();
    bed.setLevel(running ? 0.22 : 0.12);
  } else if (bed) {
    bed.setLevel(0);
  }
});

function stopSession(done = false) {
  running = false;
  cancelAnimationFrame(raf);
  startBtn.textContent = "开始";
  phaseLabel.textContent = done ? "好了" : "准备";
  stage.dataset.phase = done ? "done" : "idle";
  meta.textContent = done ? "可以去混音里设个定时" : statusText();
  setVisual(0.72, 0, 0, 0, done ? "done" : "idle");
  if (bed && soundOn) bed.setLevel(0.1);
}

function tick(now) {
  if (!running) return;
  if (now >= sessionEnd) {
    stopSession(true);
    return;
  }

  const phases = MODES[mode].phases;
  let phase = phases[phaseIndex];
  let elapsed = (now - phaseStarted) / 1000;

  while (elapsed >= phase.seconds) {
    elapsed -= phase.seconds;
    fromScale = phase.scale;
    fromFill = phase.fill;
    phaseIndex = (phaseIndex + 1) % phases.length;
    phaseStarted += phase.seconds * 1000;
    phase = phases[phaseIndex];
  }

  const t = phase.seconds <= 0 ? 1 : elapsed / phase.seconds;
  const ease = t * t * (3 - 2 * t);
  const scale = fromScale + (phase.scale - fromScale) * ease;
  const fill = fromFill + (phase.fill - fromFill) * ease;

  setVisual(scale, fill, ease, phaseIndex, phase.name);

  phaseLabel.textContent = phase.name;
  const left = Math.ceil((sessionEnd - now) / 1000);
  const m = Math.floor(left / 60);
  const s = left % 60;
  meta.textContent = `${SCENES[scene].label} · ${MODES[mode].label} · 剩余 ${m}:${String(s).padStart(2, "0")}`;

  raf = requestAnimationFrame(tick);
}

startBtn.addEventListener("click", async () => {
  if (running) {
    stopSession(false);
    return;
  }
  if (soundOn) {
    await ensureBed();
    bed.start();
    bed.setLevel(0.22);
  }
  running = true;
  startBtn.textContent = "停止";
  phaseIndex = 0;
  fromScale = 0.72;
  fromFill = 0;
  phaseStarted = performance.now();
  sessionEnd = performance.now() + durationMin * 60 * 1000;
  raf = requestAnimationFrame(tick);
});

// Init from URL / defaults
applyScene();
applyForm();
applyMode();
setChipGroup(document.getElementById("durations"), "min", durationMin);
setVisual(0.72, 0, 0, 0, "idle");
meta.textContent = statusText();
updateSoundLabel();
syncUrl();
