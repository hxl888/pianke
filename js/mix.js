import { createAudioContext, ensureRunning, createAmbientTrack } from "./audio.js";

const GROUPS = [
  {
    id: "weather",
    name: "天气与水",
    tracks: [
      { id: "softRain", name: "细雨", hint: "轻、密" },
      { id: "rain", name: "雨声", hint: "日常" },
      { id: "heavyRain", name: "暴雨", hint: "厚遮蔽" },
      { id: "thunder", name: "远雷", hint: "低频" },
      { id: "waves", name: "海浪", hint: "呼吸感" },
      { id: "stream", name: "溪流", hint: "清亮" },
      { id: "waterfall", name: "瀑布", hint: "密实" },
      { id: "snow", name: "落雪", hint: "极轻" },
    ],
  },
  {
    id: "air",
    name: "风火与叶",
    tracks: [
      { id: "wind", name: "微风", hint: "轻拂" },
      { id: "winterWind", name: "冬风", hint: "干冷" },
      { id: "leaves", name: "落叶", hint: "沙沙" },
      { id: "fire", name: "篝火", hint: "暖" },
    ],
  },
  {
    id: "birds",
    name: "鸟鸣",
    tracks: [
      { id: "sparrow", name: "麻雀", hint: "短促" },
      { id: "lark", name: "云雀", hint: "上行" },
      { id: "cuckoo", name: "布谷", hint: "两声" },
      { id: "dove", name: "斑鸠", hint: "低柔" },
      { id: "owl", name: "猫头鹰", hint: "夜" },
      { id: "forestBirds", name: "林鸟", hint: "零散" },
      { id: "dawnChorus", name: "晨间鸟群", hint: "热闹" },
    ],
  },
  {
    id: "insects",
    name: "虫鸣",
    tracks: [
      { id: "crickets", name: "蟋蟀", hint: "夏夜" },
      { id: "cicada", name: "蝉鸣", hint: "盛夏" },
      { id: "frogs", name: "蛙鸣", hint: "雨后" },
      { id: "nightBugs", name: "夜虫合鸣", hint: "细碎" },
    ],
  },
  {
    id: "noise",
    name: "底噪",
    tracks: [
      { id: "pink", name: "粉噪", hint: "遮人声" },
      { id: "brown", name: "棕噪", hint: "低沉" },
      { id: "white", name: "白噪", hint: "明亮" },
    ],
  },
];

const TRACKS = GROUPS.flatMap((g) => g.tracks.map((t) => ({ ...t, group: g.id, groupName: g.name })));

const SCENES = {
  work: {
    label: "工位静音",
    blurb: "粉噪托底，细雨与溪流盖住人声毛边。",
    mix: { softRain: 0.28, pink: 0.48, stream: 0.18 },
  },
  sleep: {
    label: "想安静一下",
    blurb: "雨幕加一点点远雷，让房间有包裹感。",
    mix: { rain: 0.48, thunder: 0.14, wind: 0.12, brown: 0.15 },
  },
  company: {
    label: "陪一会儿",
    blurb: "海浪、篝火和蟋蟀，适合发呆不睡。",
    mix: { waves: 0.38, fire: 0.26, crickets: 0.22 },
  },
  spring: {
    label: "春 · 雨后林间",
    blurb: "细雨、溪流、麻雀与布谷——潮润、刚醒过来的早晨。",
    mix: { softRain: 0.32, stream: 0.28, wind: 0.16, sparrow: 0.28, cuckoo: 0.18, forestBirds: 0.2 },
  },
  summer: {
    label: "夏 · 蝉与虫鸣",
    blurb: "蝉鸣、蟋蟀、蛙鸣，热天开窗、蝉声很近那种。",
    mix: { cicada: 0.22, crickets: 0.4, frogs: 0.18, nightBugs: 0.2, softRain: 0.12, wind: 0.1 },
  },
  autumn: {
    label: "秋 · 落叶微风",
    blurb: "落叶沙沙、微风、猫头鹰，偶尔一阵细雨。",
    mix: { leaves: 0.42, wind: 0.3, owl: 0.2, dove: 0.14, softRain: 0.18, fire: 0.16 },
  },
  winter: {
    label: "冬 · 炉火与雪",
    blurb: "冬风、落雪、篝火和棕噪，屋里暖、窗外冷。",
    mix: { winterWind: 0.32, snow: 0.35, fire: 0.4, brown: 0.22, owl: 0.1 },
  },
  dawn: {
    label: "黎明鸟群",
    blurb: "晨间鸟群为主，配溪流与微风，适合早起缓一缓。",
    mix: { dawnChorus: 0.45, forestBirds: 0.25, lark: 0.2, stream: 0.22, wind: 0.14 },
  },
  storm: {
    label: "雷雨天",
    blurb: "暴雨加远雷，遮噪最强，适合特别吵的环境。",
    mix: { heavyRain: 0.55, thunder: 0.28, wind: 0.18, brown: 0.12 },
  },
};

const levels = Object.fromEntries(TRACKS.map((t) => [t.id, 0]));
const on = Object.fromEntries(TRACKS.map((t) => [t.id, false]));

const PRESET_KEY = "faxiepianke-mix-presets";
const MAX_PRESETS = 24;

let ctx = null;
let master = null;
const engines = {};
let playing = false;
let timerId = null;
let timerEndsAt = 0;
let activeScene = "sleep";
let activePresetId = "";
const mixNarrowMq = window.matchMedia("(max-width: 899px)");
// H5: show one category at a time so the page isn't endless
let filterGroup = mixNarrowMq.matches ? "weather" : "all";
let soloId = "";

const tracksEl = document.getElementById("tracks");
const playBtn = document.getElementById("playBtn");
const copyBtn = document.getElementById("copyBtn");
const statusEl = document.getElementById("status");
const scenesEl = document.getElementById("scenes");
const seasonsEl = document.getElementById("seasons");
const timersEl = document.getElementById("timers");
const sceneBlurb = document.getElementById("sceneBlurb");
const groupFilter = document.getElementById("groupFilter");
const presetNameInput = document.getElementById("presetName");
const savePresetBtn = document.getElementById("savePresetBtn");
const dockSaveBtn = document.getElementById("dockSaveBtn");
const presetListEl = document.getElementById("presetList");
const presetEmpty = document.getElementById("presetEmpty");

function activeSceneKey() {
  return activePresetId ? `custom:${activePresetId}` : activeScene;
}

function setBlurb(key) {
  const s = SCENES[key];
  if (sceneBlurb) sceneBlurb.textContent = s ? s.blurb : "打开几轨，调到刚刚好。";
}

function currentMix() {
  const mix = {};
  TRACKS.forEach((t) => {
    if (on[t.id] && levels[t.id] > 0) mix[t.id] = Math.round(levels[t.id] * 100) / 100;
  });
  return mix;
}

function mixSummary(mix) {
  const names = Object.keys(mix)
    .map((id) => TRACKS.find((t) => t.id === id)?.name)
    .filter(Boolean);
  if (!names.length) return "空配方";
  if (names.length <= 3) return names.join(" · ");
  return `${names.slice(0, 3).join(" · ")} 等 ${names.length} 轨`;
}

function loadPresets() {
  try {
    const raw = JSON.parse(localStorage.getItem(PRESET_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((p) => p && p.id && p.name && p.mix) : [];
  } catch {
    return [];
  }
}

function savePresets(list) {
  localStorage.setItem(PRESET_KEY, JSON.stringify(list.slice(0, MAX_PRESETS)));
}

function renderPresets() {
  const list = loadPresets();
  presetEmpty.hidden = list.length > 0;
  presetListEl.innerHTML = list
    .map((p) => {
      const active = activePresetId === p.id ? "is-active" : "";
      return `<li class="preset-item ${active}" data-id="${p.id}">
        <button type="button" class="preset-load" data-load="${p.id}">
          <span class="preset-name">${escapeHtml(p.name)}</span>
          <span class="preset-meta">${escapeHtml(mixSummary(p.mix))}</span>
        </button>
        <button type="button" class="btn btn-ghost preset-del" data-del="${p.id}" aria-label="删除${escapeHtml(
        p.name
      )}">删除</button>
      </li>`;
    })
    .join("");
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const AMB_THEMES = new Set([
  "spring",
  "summer",
  "autumn",
  "winter",
  "sleep",
  "work",
  "company",
  "dawn",
  "storm",
  "custom",
]);

function ensureAmbianceFx() {
  const fx = document.getElementById("ambFx");
  if (!fx || fx.dataset.ready === "1") return;
  const bits = [];
  for (let i = 0; i < 36; i++) {
    bits.push(
      `<span class="amb-bit amb-rain" style="--i:${i};--x:${Math.random() * 100}%;--d:${(
        0.6 + Math.random() * 1.1
      ).toFixed(2)}s;--delay:${(-Math.random() * 2).toFixed(2)}s"></span>`
    );
  }
  for (let i = 0; i < 28; i++) {
    bits.push(
      `<span class="amb-bit amb-snow" style="--i:${i};--x:${Math.random() * 100}%;--s:${(
        0.5 + Math.random() * 1.2
      ).toFixed(2)};--d:${(4 + Math.random() * 5).toFixed(2)}s;--delay:${(-Math.random() * 6).toFixed(
        2
      )}s;--drift:${(Math.random() * 40 - 20).toFixed(0)}px"></span>`
    );
  }
  for (let i = 0; i < 14; i++) {
    bits.push(
      `<span class="amb-bit amb-leaf" style="--i:${i};--x:${Math.random() * 100}%;--d:${(
        5 + Math.random() * 6
      ).toFixed(2)}s;--delay:${(-Math.random() * 7).toFixed(2)}s;--rot:${(
        Math.random() * 360
      ).toFixed(0)}deg;--hue:${(15 + Math.random() * 40).toFixed(0)}"></span>`
    );
  }
  for (let i = 0; i < 16; i++) {
    bits.push(
      `<span class="amb-bit amb-petal" style="--i:${i};--x:${Math.random() * 100}%;--d:${(
        6 + Math.random() * 7
      ).toFixed(2)}s;--delay:${(-Math.random() * 8).toFixed(2)}s"></span>`
    );
  }
  for (let i = 0; i < 18; i++) {
    bits.push(
      `<span class="amb-bit amb-firefly" style="--i:${i};--x:${(10 + Math.random() * 80).toFixed(
        1
      )}%;--y:${(20 + Math.random() * 60).toFixed(1)}%;--d:${(3 + Math.random() * 4).toFixed(
        2
      )}s;--delay:${(-Math.random() * 4).toFixed(2)}s"></span>`
    );
  }
  for (let i = 0; i < 10; i++) {
    bits.push(
      `<span class="amb-bit amb-ember" style="--i:${i};--x:${(20 + Math.random() * 60).toFixed(
        1
      )}%;--d:${(3 + Math.random() * 3).toFixed(2)}s;--delay:${(-Math.random() * 3).toFixed(2)}s"></span>`
    );
  }
  for (let i = 0; i < 8; i++) {
    bits.push(`<span class="amb-bit amb-bird" style="--i:${i};--y:${(12 + i * 8).toFixed(0)}%;--d:${(
      12 + Math.random() * 10
    ).toFixed(2)}s;--delay:${(-Math.random() * 12).toFixed(2)}s"></span>`);
  }
  fx.innerHTML = bits.join("");
  fx.dataset.ready = "1";
}

function setAmbianceTheme(theme) {
  ensureAmbianceFx();
  const key = AMB_THEMES.has(theme) ? theme : "custom";
  const amb = document.getElementById("mixAmbiance");
  if (amb) amb.dataset.theme = key;
  document.body.dataset.amb = key;
}

function applyMixObject(mix, opts = {}) {
  TRACKS.forEach((t) => {
    levels[t.id] = 0;
    on[t.id] = false;
  });
  Object.entries(mix || {}).forEach(([id, v]) => {
    if (!(id in levels)) return;
    const level = typeof v === "number" ? v : Number(v);
    if (!(level > 0)) return;
    levels[id] = Math.min(1, Math.max(0, level));
    on[id] = true;
  });
  activeScene = opts.scene || "";
  activePresetId = opts.presetId || "";
  soloId = "";
  if (opts.blurb) sceneBlurb.textContent = opts.blurb;
  else if (activeScene && SCENES[activeScene]) setBlurb(activeScene);
  else if (activePresetId) {
    const p = loadPresets().find((x) => x.id === activePresetId);
    sceneBlurb.textContent = p ? `自定义：${p.name}` : "自定义配方";
  } else sceneBlurb.textContent = "打开几轨，调到刚刚好。";
  setAmbianceTheme(activePresetId ? "custom" : activeScene || "custom");
  renderSceneChips();
  renderPresets();
  renderTracks();
  syncEngines();
  writeUrl(activeSceneKey());
}

function saveCurrentPreset() {
  const mix = currentMix();
  if (!Object.keys(mix).length) {
    setStatus("先打开至少一轨再保存");
    presetNameInput.focus();
    return;
  }
  let name = presetNameInput.value.trim();
  if (!name) {
    name = `我的配方 ${new Date().toLocaleString("zh-CN", {
      month: "numeric",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  }
  const list = loadPresets();
  const existing = list.findIndex((p) => p.name === name);
  const preset = {
    id: existing >= 0 ? list[existing].id : `c_${Date.now().toString(36)}`,
    name,
    mix,
    updatedAt: Date.now(),
  };
  if (existing >= 0) list[existing] = preset;
  else list.unshift(preset);
  savePresets(list);
  activePresetId = preset.id;
  activeScene = "";
  presetNameInput.value = "";
  renderPresets();
  renderSceneChips();
  sceneBlurb.textContent = `已保存：${preset.name}`;
  setStatus(`已保存「${preset.name}」`);
  writeUrl(activeSceneKey());
}

function renderSceneChips() {
  const mood = ["work", "sleep", "company", "dawn", "storm"];
  const season = ["spring", "summer", "autumn", "winter"];

  scenesEl.innerHTML = mood
    .map(
      (k) =>
        `<button type="button" class="chip ${
          !activePresetId && activeScene === k ? "is-active" : ""
        }" data-scene="${k}">${SCENES[k].label}</button>`
    )
    .join("");

  seasonsEl.innerHTML = season
    .map((k) => {
      const s = SCENES[k];
      return `<button type="button" class="theme-card ${
        !activePresetId && activeScene === k ? "is-active" : ""
      }" data-scene="${k}">
        <span class="theme-name">${s.label}</span>
        <span class="theme-blurb">${s.blurb}</span>
      </button>`;
    })
    .join("");
}

function renderGroupFilter() {
  groupFilter.innerHTML = [
    `<button type="button" class="chip ${filterGroup === "all" ? "is-active" : ""}" data-group="all">全部</button>`,
    ...GROUPS.map(
      (g) =>
        `<button type="button" class="chip ${filterGroup === g.id ? "is-active" : ""}" data-group="${g.id}">${
          g.name
        }</button>`
    ),
  ].join("");
}

function updateSoloChrome() {
  const exitBtn = document.getElementById("soloExitBtn");
  if (!exitBtn) return;
  if (soloId) {
    const name = TRACKS.find((t) => t.id === soloId)?.name || "单轨";
    exitBtn.hidden = false;
    exitBtn.textContent = `退出单听 · ${name}`;
  } else {
    exitBtn.hidden = true;
  }
}

function renderTracks() {
  const groups = filterGroup === "all" ? GROUPS : GROUPS.filter((g) => g.id === filterGroup);
  const soloing = Boolean(soloId);
  tracksEl.innerHTML = groups
    .map((g) => {
      const rows = g.tracks
        .map((t) => {
          const pct = Math.round(levels[t.id] * 100);
          const isSolo = soloId === t.id;
          const dimmed = soloing && !isSolo;
          return `<div class="track ${on[t.id] ? "is-on" : ""} ${isSolo ? "is-solo" : ""} ${
            dimmed ? "is-dimmed" : ""
          }" data-id="${t.id}">
            <button type="button" class="track-toggle" aria-pressed="${on[t.id]}" aria-label="开关${t.name}">${
            on[t.id] ? "开" : "关"
          }</button>
            <div>
              <div class="track-name">${t.name}<span class="track-hint">${t.hint || ""}</span></div>
              <input type="range" min="0" max="100" value="${pct}" aria-label="${t.name}音量" ${
            dimmed ? "disabled" : ""
          } />
            </div>
            <div class="track-side">
              <span class="track-pct">${pct}%</span>
              <button type="button" class="track-solo ${isSolo ? "is-active" : ""}" data-solo="${
            t.id
          }" aria-pressed="${isSolo}" title="单独听这一轨">${isSolo ? "单听中" : "单听"}</button>
            </div>
          </div>`;
        })
        .join("");
      return `<section class="track-group" aria-labelledby="g-${g.id}">
        <h3 id="g-${g.id}">${g.name}<span>${g.tracks.length} 轨</span></h3>
        <div class="track-grid">${rows}</div>
      </section>`;
    })
    .join("");
  updateSoloChrome();
}

function applyScene(name) {
  if (!SCENES[name]) return;
  applyMixObject(SCENES[name].mix, { scene: name, presetId: "" });
}

function writeUrl(scene) {
  const params = new URLSearchParams();
  if (scene) {
    if (String(scene).startsWith("custom:")) params.set("preset", String(scene).slice(7));
    else params.set("scene", scene);
  }
  TRACKS.forEach((t) => {
    if (on[t.id] && levels[t.id] > 0) {
      params.set(t.id, String(Math.round(levels[t.id] * 100)));
    }
  });
  const qs = params.toString();
  history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
}

function readUrl() {
  const params = new URLSearchParams(location.search);
  const scene = params.get("scene");
  const presetId = params.get("preset");
  let hasLevels = false;
  const mixFromUrl = {};
  TRACKS.forEach((t) => {
    if (params.has(t.id)) {
      const v = Math.min(100, Math.max(0, Number(params.get(t.id)))) / 100;
      mixFromUrl[t.id] = v;
      hasLevels = true;
    }
  });
  if (presetId) {
    const p = loadPresets().find((x) => x.id === presetId);
    if (p) {
      applyMixObject(hasLevels ? mixFromUrl : p.mix, {
        presetId: p.id,
        blurb: `自定义：${p.name}`,
      });
      return;
    }
  }
  if (hasLevels) {
    applyMixObject(mixFromUrl, {
      scene: scene && SCENES[scene] ? scene : "",
      presetId: "",
      blurb: scene && SCENES[scene] ? SCENES[scene].blurb : "自定义组合",
    });
  } else if (scene && SCENES[scene]) {
    applyScene(scene);
  } else {
    applyScene("sleep");
  }
}

async function ensureAudio() {
  if (!ctx) {
    ctx = createAudioContext();
    master = ctx.createGain();
    master.gain.value = 0.85;
    master.connect(ctx.destination);
  }
  await ensureRunning(ctx);
}

function engineFor(id) {
  if (!engines[id]) {
    engines[id] = createAmbientTrack(ctx, master, id);
  }
  return engines[id];
}

function syncEngines() {
  if (!ctx) return;
  TRACKS.forEach((t) => {
    let playLevel = 0;
    if (playing && soloId) {
      if (soloId === t.id) playLevel = levels[t.id] > 0 ? levels[t.id] : 0.45;
    } else if (playing && on[t.id] && levels[t.id] > 0) {
      playLevel = levels[t.id];
    }
    if (playLevel <= 0) {
      if (engines[t.id]) engines[t.id].setLevel(0);
      return;
    }
    const eng = engineFor(t.id);
    eng.start();
    const boost = [
      "sparrow",
      "lark",
      "cuckoo",
      "dove",
      "owl",
      "forestBirds",
      "dawnChorus",
      "crickets",
      "cicada",
      "frogs",
      "nightBugs",
    ].includes(t.id)
      ? 0.7
      : 0.5;
    eng.setLevel(playLevel * boost);
  });
}

async function setSolo(id) {
  if (soloId === id) {
    soloId = "";
    setStatus(playing ? "已恢复混音" : "已退出单听");
  } else {
    soloId = id;
    if (levels[id] <= 0) levels[id] = 0.45;
    on[id] = true;
    const name = TRACKS.find((t) => t.id === id)?.name || "这一轨";
    setStatus(`单听：${name}`);
    await ensureAudio();
    if (!playing) {
      playing = true;
      playBtn.textContent = "暂停";
      if (master) master.gain.value = 0.85;
    }
  }
  renderTracks();
  syncEngines();
}

function clearSolo() {
  if (!soloId) return;
  soloId = "";
  renderTracks();
  syncEngines();
  setStatus(playing ? "已恢复混音" : "已退出单听");
}

function setStatus(text) {
  statusEl.textContent = text;
}

function clearTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  timerEndsAt = 0;
  timersEl.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
}

function startTimer(minutes) {
  clearTimer();
  if (!minutes) {
    setStatus(playing ? "播放中" : "未播放");
    return;
  }
  const chip = timersEl.querySelector(`[data-min="${minutes}"]`);
  if (chip) chip.classList.add("is-active");
  timerEndsAt = Date.now() + minutes * 60 * 1000;
  timerId = setInterval(() => {
    const left = Math.max(0, timerEndsAt - Date.now());
    const m = Math.floor(left / 60000);
    const s = Math.floor((left % 60000) / 1000);
    setStatus(`定时 ${m}:${String(s).padStart(2, "0")}`);
    if (left <= 0) fadeOutAndStop();
  }, 400);
}

async function fadeOutAndStop() {
  clearTimer();
  if (!ctx || !master) {
    playing = false;
    playBtn.textContent = "播放";
    setStatus("已到时安静");
    return;
  }
  const t = ctx.currentTime;
  master.gain.cancelScheduledValues(t);
  master.gain.setValueAtTime(master.gain.value, t);
  master.gain.linearRampToValueAtTime(0.0001, t + 8);
  setStatus("正在淡出…");
  setTimeout(() => {
    playing = false;
    playBtn.textContent = "播放";
    TRACKS.forEach((tr) => engines[tr.id]?.setLevel(0));
    if (master) master.gain.value = 0.85;
    setStatus("已到时安静");
  }, 8200);
}

playBtn.addEventListener("click", async () => {
  await ensureAudio();
  playing = !playing;
  playBtn.textContent = playing ? "暂停" : "播放";
  if (playing) {
    if (master) master.gain.value = 0.85;
    syncEngines();
    setStatus(timerEndsAt ? statusEl.textContent : "播放中");
  } else {
    TRACKS.forEach((t) => engines[t.id]?.setLevel(0));
    setStatus("已暂停");
  }
});

copyBtn.addEventListener("click", async () => {
  writeUrl(activeSceneKey());
  try {
    await navigator.clipboard.writeText(location.href);
    copyBtn.textContent = "已复制";
    setTimeout(() => (copyBtn.textContent = "复制链接"), 1500);
  } catch {
    copyBtn.textContent = "复制失败";
    setTimeout(() => (copyBtn.textContent = "复制链接"), 1500);
  }
});

function onSceneClick(e) {
  const btn = e.target.closest("[data-scene]");
  if (!btn) return;
  applyScene(btn.dataset.scene);
  if (playing) syncEngines();
}

scenesEl.addEventListener("click", onSceneClick);
seasonsEl.addEventListener("click", onSceneClick);

groupFilter.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-group]");
  if (!btn) return;
  filterGroup = btn.dataset.group;
  renderGroupFilter();
  renderTracks();
});

timersEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-min]");
  if (!btn) return;
  startTimer(Number(btn.dataset.min));
});

function markCustomDirty() {
  // 手动改音量后仍保留当前自定义选中态，但不强制清掉
  writeUrl(activeSceneKey());
}

tracksEl.addEventListener("click", (e) => {
  const soloBtn = e.target.closest("[data-solo]");
  if (soloBtn) {
    setSolo(soloBtn.dataset.solo);
    return;
  }
  const toggle = e.target.closest(".track-toggle");
  if (!toggle) return;
  const row = toggle.closest(".track");
  const id = row.dataset.id;
  on[id] = !on[id];
  if (on[id] && levels[id] === 0) levels[id] = 0.4;
  if (!on[id]) levels[id] = 0;
  renderTracks();
  syncEngines();
  markCustomDirty();
});

document.getElementById("soloExitBtn")?.addEventListener("click", clearSolo);

/** H5: vertical pan scrolls the page; only commit volume after a clear horizontal drag (or a tap). */
let rangeGesture = null;

function applyRangeInput(input) {
  const row = input.closest(".track");
  if (!row) return;
  const id = row.dataset.id;
  levels[id] = Number(input.value) / 100;
  on[id] = levels[id] > 0;
  const pct = row.querySelector(".track-pct");
  if (pct) pct.textContent = `${Math.round(levels[id] * 100)}%`;
  row.classList.toggle("is-on", on[id]);
  const toggle = row.querySelector(".track-toggle");
  if (toggle) {
    toggle.textContent = on[id] ? "开" : "关";
    toggle.setAttribute("aria-pressed", String(on[id]));
  }
  syncEngines();
  markCustomDirty();
}

function restoreRangeGestureValue() {
  if (!rangeGesture) return;
  const { input, startValue } = rangeGesture;
  input.value = String(startValue);
  const row = input.closest(".track");
  const pct = row?.querySelector(".track-pct");
  if (pct) pct.textContent = `${startValue}%`;
}

function endRangeGesture(e) {
  if (!rangeGesture || (e && e.pointerId !== rangeGesture.id)) return;
  const g = rangeGesture;
  if (g.mode === "scroll") {
    restoreRangeGestureValue();
  } else if (g.mode === "pending") {
    // Tap on track/thumb — commit the native value jump
    applyRangeInput(g.input);
  }
  g.input.classList.remove("is-sliding");
  rangeGesture = null;
}

tracksEl.addEventListener(
  "pointerdown",
  (e) => {
    const input = e.target.closest?.('input[type="range"]');
    if (!input || input.disabled || !tracksEl.contains(input)) return;
    if (e.button != null && e.button !== 0) return;
    const row = input.closest(".track");
    const id = row?.dataset.id;
    rangeGesture = {
      id: e.pointerId,
      input,
      // Prefer app state so a native jump on the same touch can't poison the baseline
      startValue: id != null ? Math.round(levels[id] * 100) : Number(input.value),
      x: e.clientX,
      y: e.clientY,
      mode: "pending", // pending | slide | scroll
    };
  },
  true
);
tracksEl.addEventListener(
  "pointermove",
  (e) => {
    if (!rangeGesture || e.pointerId !== rangeGesture.id || rangeGesture.mode !== "pending") return;
    const dx = Math.abs(e.clientX - rangeGesture.x);
    const dy = Math.abs(e.clientY - rangeGesture.y);
    if (dx < 10 && dy < 10) return;
    // Mostly vertical → treat as page scroll, revert any accidental jump
    if (dy > dx * 1.15) {
      rangeGesture.mode = "scroll";
      restoreRangeGestureValue();
      rangeGesture.input.blur?.();
      return;
    }
    rangeGesture.mode = "slide";
    rangeGesture.input.classList.add("is-sliding");
    try {
      rangeGesture.input.setPointerCapture?.(e.pointerId);
    } catch {
      /* ignore */
    }
    applyRangeInput(rangeGesture.input);
  },
  { passive: true }
);

tracksEl.addEventListener("pointerup", endRangeGesture);
tracksEl.addEventListener("pointercancel", endRangeGesture);

tracksEl.addEventListener("input", (e) => {
  if (e.target.type !== "range") return;
  if (rangeGesture && rangeGesture.input === e.target) {
    if (rangeGesture.mode === "scroll") {
      restoreRangeGestureValue();
      return;
    }
    if (rangeGesture.mode === "pending") {
      // Defer state until we know slide vs scroll; only mirror the label
      const pct = e.target.closest(".track")?.querySelector(".track-pct");
      if (pct) pct.textContent = `${e.target.value}%`;
      return;
    }
  }
  applyRangeInput(e.target);
});

savePresetBtn.addEventListener("click", saveCurrentPreset);
dockSaveBtn.addEventListener("click", () => {
  document.getElementById("saved-title")?.scrollIntoView({ behavior: "smooth", block: "start" });
  presetNameInput.focus();
  if (presetNameInput.value.trim() || Object.keys(currentMix()).length) {
    // 底栏快捷：有名字直接存，没名字也按默认名存
    saveCurrentPreset();
  }
});
presetNameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    saveCurrentPreset();
  }
});

presetListEl.addEventListener("click", (e) => {
  const del = e.target.closest("[data-del]");
  if (del) {
    const id = del.dataset.del;
    const list = loadPresets().filter((p) => p.id !== id);
    savePresets(list);
    if (activePresetId === id) activePresetId = "";
    renderPresets();
    setStatus("已删除配方");
    return;
  }
  const load = e.target.closest("[data-load]");
  if (!load) return;
  const p = loadPresets().find((x) => x.id === load.dataset.load);
  if (!p) return;
  applyMixObject(p.mix, { presetId: p.id, blurb: `自定义：${p.name}` });
  if (playing) syncEngines();
  setStatus(`已加载「${p.name}」`);
});

renderGroupFilter();
renderPresets();
readUrl();

function syncMixFolds() {
  document.querySelectorAll(".mix-fold").forEach((el) => {
    el.open = !mixNarrowMq.matches;
  });
}

function syncMixNarrowLibrary(forceDefault = false) {
  // Prefer one category on H5 so the page stays short
  if (mixNarrowMq.matches) {
    if (forceDefault || filterGroup === "all") {
      filterGroup = "weather";
      renderGroupFilter();
      renderTracks();
    }
  } else if (filterGroup === "weather") {
    // Leaving H5: restore full library unless user picked another group
    filterGroup = "all";
    renderGroupFilter();
    renderTracks();
  }
  syncMixFolds();
}

// Run after layout so matchMedia reflects the real viewport (esp. mobile emulation)
requestAnimationFrame(() => syncMixNarrowLibrary(true));
mixNarrowMq.addEventListener("change", () => syncMixNarrowLibrary(false));
