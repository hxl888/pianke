const SHAPES = [
  "pill",
  "circle",
  "ellipse",
  "square",
  "round-rect",
  "diamond",
  "triangle",
  "hex",
  "soft-blob",
];

const TAGS = [
  // Mix scenes
  { label: "春", sub: "雨后林间", href: "./mix.html?scene=spring", tone: "moss", shape: "soft-blob" },
  { label: "夏", sub: "蝉与虫鸣", href: "./mix.html?scene=summer", tone: "sun", shape: "circle" },
  { label: "秋", sub: "落叶微风", href: "./mix.html?scene=autumn", tone: "amber", shape: "round-rect" },
  { label: "冬", sub: "炉火与雪", href: "./mix.html?scene=winter", tone: "ice", shape: "hex" },
  { label: "工位静音", sub: "粉噪细雨", href: "./mix.html?scene=work", tone: "steel", shape: "round-rect" },
  { label: "雷雨天", sub: "强遮蔽", href: "./mix.html?scene=storm", tone: "storm", shape: "hex" },
  { label: "黎明", sub: "鸟群", href: "./mix.html?scene=dawn", tone: "dawn", shape: "ellipse" },
  { label: "入睡", sub: "雨声盖住", href: "./mix.html?scene=sleep", tone: "gold", shape: "pill" },
  { label: "陪一会儿", sub: "海浪篝火", href: "./mix.html?scene=company", tone: "coral", shape: "square" },
  // Hands tools
  { label: "吹蒲公英", sub: "层次·一键吹", href: "./hands.html?tool=dandelion", tone: "lime", shape: "soft-blob" },
  { label: "泡泡纸", sub: "啵啵啵", href: "./hands.html?tool=bubbles", tone: "teal", shape: "circle" },
  { label: "碎纸机", sub: "一条条撕", href: "./hands.html?tool=shred", tone: "paper", shape: "square" },
  { label: "烧掉", sub: "写下来", href: "./hands.html?tool=burn", tone: "ember", shape: "soft-blob" },
  { label: "沙庭", sub: "慢慢耙", href: "./hands.html?tool=sand", tone: "gold", shape: "hex" },
  { label: "涟漪池", sub: "圈圈散开", href: "./hands.html?tool=pond", tone: "ice", shape: "ellipse" },
  { label: "碎玻璃", sub: "裂开再砸碎", href: "./hands.html?tool=glass", tone: "indigo", shape: "diamond" },
  { label: "放飞气球", sub: "点一下飘走", href: "./hands.html?tool=balloons", tone: "rose", shape: "soft-blob" },
  { label: "乱涂", sub: "快细慢粗", href: "./hands.html?tool=scribble", tone: "amber", shape: "round-rect" },
  { label: "捏捏球", sub: "捏扁回弹 · 换皮", href: "./hands.html?tool=squeeze", tone: "dawn", shape: "circle" },
  { label: "砸一下", sub: "点飞连砸", href: "./hands.html?tool=punch", tone: "storm", shape: "hex" },
  { label: "敲木鱼", sub: "笃一下", href: "./hands.html?tool=fish", tone: "wood", shape: "ellipse" },
  { label: "陀螺", sub: "甩一下转", href: "./hands.html?tool=spinner", tone: "sun", shape: "circle" },
  { label: "戳果冻", sub: "戳窝 · 黏丝 · 换味", href: "./hands.html?tool=jelly", tone: "plum", shape: "soft-blob" },
  { label: "鼓垫", sub: "连敲会亮", href: "./hands.html?tool=drums", tone: "coral", shape: "square" },
  { label: "刮刮乐", sub: "刮开看安慰", href: "./hands.html?tool=scratch", tone: "lime", shape: "round-rect" },
  { label: "纸飞机", sub: "一架架飞走", href: "./hands.html?tool=plane", tone: "indigo", shape: "triangle" },
  { label: "开关墙", sub: "扳拨乱按", href: "./hands.html?tool=switches", tone: "steel", shape: "pill" },
  { label: "消消形", sub: "多套可换", href: "./hands.html?tool=tiles", tone: "lime", shape: "soft-blob" },
  { label: "倒豆子", sub: "砸着解压", href: "./hands.html?tool=beans", tone: "wood", shape: "ellipse" },
  { label: "过年烟花", sub: "红金炸开", href: "./hands.html?tool=fireworks", tone: "ember", shape: "diamond" },
  { label: "堆雪人", sub: "堆成各种形", href: "./hands.html?tool=snowman", tone: "ice", shape: "soft-blob" },
  { label: "黑洞", sub: "吞掉字", href: "./hands.html?tool=void", tone: "void", shape: "circle" },
  { label: "摇一摇", sub: "手机晃一晃", href: "./hands.html?tool=shake", tone: "amber", shape: "soft-blob" },
  { label: "摇色子", sub: "点数·决定·乱骰", href: "./hands.html?tool=dice", tone: "sun", shape: "square" },
  { label: "撕保护膜", sub: "经典·超粘·气泡·双层", href: "./hands.html?tool=peel", tone: "steel", shape: "round-rect" },
  { label: "砸冰块", sub: "霜裂连锁", href: "./hands.html?tool=ice", tone: "ice", shape: "hex" },
  { label: "多米诺", sub: "越倒越快", href: "./hands.html?tool=domino", tone: "amber", shape: "pill" },
  { label: "拍蚊子", sub: "换拍子拍扁", href: "./hands.html?tool=swat", tone: "storm", shape: "ellipse" },
  { label: "机械键盘", sub: "乱敲键帽", href: "./hands.html?tool=keys", tone: "indigo", shape: "square" },
];

const field = document.getElementById("floatField");
const hint = document.getElementById("hubHint");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrowMq = window.matchMedia("(max-width: 640px)");

function rand(a, b) {
  return a + Math.random() * (b - a);
}

function hitsReserved(x, y) {
  // Brand title (left-upper) + thin mood chips — leave the rest for tags
  if (x < 52 && y < 22) return true;
  if (x < 44 && y >= 22 && y < 34) return true;
  return false;
}

function pickSlots(count) {
  const narrow = narrowMq.matches;
  // Mobile: fill playground. Desktop: fill mid/right/lower, keep brand readable.
  const zones = narrow
    ? [
        { x: [10, 30], y: [8, 22] },
        { x: [70, 90], y: [6, 20] },
        { x: [38, 62], y: [12, 26] },
        { x: [8, 28], y: [28, 42] },
        { x: [72, 92], y: [26, 40] },
        { x: [36, 64], y: [34, 48] },
        { x: [6, 26], y: [48, 62] },
        { x: [74, 94], y: [46, 60] },
        { x: [32, 52], y: [54, 68] },
        { x: [52, 72], y: [58, 72] },
        { x: [12, 34], y: [70, 86] },
        { x: [66, 90], y: [72, 90] },
        { x: [38, 62], y: [76, 92] },
      ]
    : [
        { x: [72, 94], y: [6, 22] },
        { x: [54, 72], y: [10, 26] },
        { x: [78, 96], y: [24, 40] },
        { x: [58, 78], y: [28, 44] },
        { x: [46, 66], y: [34, 50] },
        { x: [8, 24], y: [38, 54] },
        { x: [72, 94], y: [44, 60] },
        { x: [28, 48], y: [42, 58] },
        { x: [50, 70], y: [50, 66] },
        { x: [6, 24], y: [58, 76] },
        { x: [74, 96], y: [62, 80] },
        { x: [26, 46], y: [64, 82] },
        { x: [48, 68], y: [68, 86] },
        { x: [10, 30], y: [78, 94] },
        { x: [66, 88], y: [78, 94] },
        { x: [38, 58], y: [80, 94] },
      ];
  const minDist = narrow
    ? count > 28
      ? 16
      : 22
    : count > 28
      ? 32
      : count > 14
        ? 46
        : 70;
  const slots = [];
  for (let i = 0; i < count; i++) {
    const z = zones[i % zones.length];
    let placed = null;
    for (let attempt = 0; attempt < 48; attempt++) {
      const x = rand(z.x[0], z.x[1]);
      const y = rand(z.y[0], z.y[1]);
      if (!narrow && hitsReserved(x, y)) continue;
      const ok = slots.every((s) => {
        const dx = s.x - x;
        const dy = (s.y - y) * 1.3;
        return dx * dx + dy * dy > minDist;
      });
      if (ok) {
        placed = { x, y };
        break;
      }
    }
    if (!placed) {
      for (let attempt = 0; attempt < 24; attempt++) {
        const x = rand(50, 94);
        const y = rand(36, 90);
        if (!hitsReserved(x, y)) {
          placed = { x, y };
          break;
        }
      }
    }
    slots.push(placed || { x: rand(70, 92), y: rand(55, 88) });
  }
  return slots;
}

const coarsePointer = window.matchMedia("(hover: none), (pointer: coarse)").matches;

function bindHint(el, tag) {
  // Touch devices: skip bottom status strip (focus/tap would flash a bar)
  if (!hint || coarsePointer || narrowMq.matches) return;
  const show = () => {
    hint.textContent = `${tag.label} · ${tag.sub}`;
  };
  const hide = () => {
    hint.textContent = "";
  };
  el.addEventListener("mouseenter", show);
  el.addEventListener("focus", show);
  el.addEventListener("mouseleave", hide);
  el.addEventListener("blur", hide);
}

function sizeClass(i) {
  if (i % 8 === 0) return " orb-lg";
  if (i % 5 === 2) return " orb-sm";
  return "";
}

function placeTags() {
  field.innerHTML = "";
  const slots = pickSlots(TAGS.length);
  const frag = document.createDocumentFragment();

  TAGS.forEach((tag, i) => {
    const shape = tag.shape || SHAPES[i % SHAPES.length];
    const a = document.createElement("a");
    a.className = `float-orb tone-${tag.tone} shape-${shape}${sizeClass(i)}${reduceMotion ? " is-still" : ""}`;
    a.href = tag.href;
    a.innerHTML = `<span class="orb-chip"><span class="orb-label">${tag.label}</span><span class="orb-sub">${tag.sub}</span></span>`;
    a.style.left = `${slots[i].x.toFixed(2)}%`;
    a.style.top = `${slots[i].y.toFixed(2)}%`;
    a.style.setProperty("--enter-delay", `${(0.04 + i * 0.018).toFixed(2)}s`);
    if (!reduceMotion) {
      const narrow = narrowMq.matches;
      a.style.setProperty("--drift-dur", `${rand(narrow ? 7.2 : 6.2, narrow ? 10.5 : 9.4).toFixed(2)}s`);
      a.style.setProperty("--drift-delay", `${(-rand(0, 8)).toFixed(2)}s`);
      a.style.setProperty(
        "--dx1",
        `${(rand(narrow ? 6 : 14, narrow ? 14 : 28) * (Math.random() < 0.5 ? -1 : 1)).toFixed(1)}px`
      );
      a.style.setProperty("--dy1", `${(-rand(narrow ? 5 : 12, narrow ? 12 : 26)).toFixed(1)}px`);
      a.style.setProperty(
        "--dx2",
        `${(rand(narrow ? 5 : 10, narrow ? 12 : 24) * (Math.random() < 0.5 ? -1 : 1)).toFixed(1)}px`
      );
      a.style.setProperty("--dy2", `${rand(narrow ? 5 : 10, narrow ? 12 : 24).toFixed(1)}px`);
      a.style.setProperty(
        "--rot",
        `${(rand(narrow ? 1.5 : 3, narrow ? 3.5 : 7) * (Math.random() < 0.5 ? -1 : 1)).toFixed(1)}deg`
      );
    }
    bindHint(a, tag);
    frag.appendChild(a);
  });

  field.appendChild(frag);
}

placeTags();
narrowMq.addEventListener("change", () => placeTags());
document.addEventListener("visibilitychange", () => {
  document.body.classList.toggle("hub-paused", document.hidden);
});

// Clear sticky focus rectangle after tap (common mobile WebKit/Chrome flash)
document.addEventListener(
  "touchend",
  (e) => {
    const t = e.target.closest("a, button");
    if (!t) return;
    requestAnimationFrame(() => t.blur());
  },
  { passive: true }
);
