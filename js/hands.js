import {
  createAudioContext,
  ensureRunning,
  playPop,
  playShred,
  playCrack,
  playWhoosh,
  playThud,
  playDrum,
  playSplash,
  playKnock,
  playDing,
  playClick,
  playFireworkRise,
  playFireworkBurst,
  playSandRake,
  playFoilScratch,
  playStone,
  playSquish,
  playBounce,
  playScribble,
  playBurn,
  playVoid,
  playPlane,
  playBean,
  playSnow,
  playBalloon,
  playSpin,
  playTile,
  playPeel,
  playIce,
  playDomino,
  playSeed,
  playBuzz,
  playSlap,
  playKey,
} from "./audio.js";

const TOOLS = [
  { id: "dandelion", name: "吹蒲公英", cat: "slow", blurb: "一丛有远近层次；点哪朵吹哪朵，也可一键吹散；按住猛吹，吹光会再绽。" },
  { id: "bubbles", name: "泡泡纸", cat: "hands", blurb: "彩色泡泡，划过去啵啵啵。击碎有随机特效；偶有大金泡与连击。" },
  { id: "shred", name: "碎纸机", cat: "words", blurb: "先写多条进清单，可一条条撕，也可「一起撕掉」。" },
  { id: "burn", name: "烧掉", cat: "words", blurb: "先堆一叠，可一条条烧，也可「一起烧掉」。" },
  { id: "sand", name: "沙庭", cat: "slow", blurb: "耙出纹理，摆几块石头。浪纹、螺旋一键成景。" },
  { id: "pond", name: "涟漪池", cat: "slow", blurb: "彩色涟漪随机散开。拖动连涟，双击大浪，点浮物会爆开；可换水色、落雨。" },
  { id: "glass", name: "碎玻璃", cat: "force", blurb: "点裂开、再砸碎，碎片飞溅。清脆一点。" },
  { id: "balloons", name: "放飞气球", cat: "force", blurb: "点一下，让它飘走。" },
  { id: "scribble", name: "乱涂", cat: "hands", blurb: "快细慢粗，还能彩虹乱涂；擦掉也有小火花。" },
  { id: "squeeze", name: "捏捏球", cat: "slow", blurb: "按住捏紧、松手回弹；捏得越狠形变越大，可换皮色。" },
  { id: "punch", name: "砸一下", cat: "force", blurb: "点飞乱飘的块；连砸有反馈，清场更爽。" },
  { id: "fish", name: "敲木鱼", cat: "slow", blurb: "笃、笃、笃。敲一下，心念转一下。" },
  { id: "spinner", name: "陀螺", cat: "slow", blurb: "点一下加速，或滑动甩转；转快会冒火星。" },
  { id: "jelly", name: "戳果冻", cat: "hands", blurb: "杯里果冻：戳出小窝、拖出黏丝，果肉会晃；可换口味。" },
  { id: "drums", name: "鼓垫", cat: "hands", blurb: "六个鼓面，连敲会亮，乱敲也是节奏。" },
  { id: "scratch", name: "刮刮乐", cat: "slow", blurb: "刮开涂层，看一句小安慰。" },
  { id: "plane", name: "纸飞机", cat: "words", blurb: "先写多条，可一架架飞，也可「一起飞走」。" },
  { id: "switches", name: "开关墙", cat: "force", blurb: "拨杆、跷板、按钮混着来；全开全关乱按，亮灯掌控感拉满。" },
  { id: "tiles", name: "消消形", cat: "hands", blurb: "横或竖至少 3 个相同才能消；消完落下，连消会继续。可换多套形。" },
  { id: "beans", name: "倒豆子", cat: "hands", blurb: "点的位置会改倒法。绿豆、红豆、黑豆、咖啡豆、糖豆，偶尔一颗金豆。" },
  { id: "fireworks", name: "过年烟花", cat: "hands", blurb: "点夜空放礼花，偶有大烟花；连点开鞭炮；可开「满屏连放」。" },
  { id: "snowman", name: "堆雪人", cat: "hands", blurb: "点一下叠雪球；一键堆成经典、瘦塔、胖墩、爱心、小狗等形状，不爽就推倒。" },
  { id: "void", name: "黑洞", cat: "words", blurb: "先写多条，可一条条吞，也可「一起吞掉」。" },
  { id: "shake", name: "摇一摇", cat: "force", blurb: "每次晃都不一样：碎裂、烟花、地震、弹幕、静电；偶有大摇。电脑可点、滑或按空格。" },
  { id: "dice", name: "摇色子", cat: "hands", blurb: "一颗、两颗、决定、心情、乱骰——每次花样不同；按住蓄力再松，偶有大满贯。" },
  { id: "peel", name: "撕保护膜", cat: "hands", blurb: "经典、超粘、气泡、双层、乱撕——手感各不同；中途会卡住，撕完屏幕亮一截。" },
  { id: "ice", name: "砸冰块", cat: "force", blurb: "霜层→裂纹→砸碎，碎冰飞溅；邻块会抖裂，连砸有连击与连锁。" },
  { id: "domino", name: "多米诺", cat: "force", blurb: "横排、竖排、转圈、三角、四方、斜排、弯弧、折线——换着摆；点下去连锁推，偶有甩一圈再倒。" },
  { id: "swat", name: "拍蚊子", cat: "force", blurb: "换网拍、蒲扇等拍子，还有大中小；点准拍扁，连拍有连击。" },
  { id: "keys", name: "机械键盘", cat: "hands", blurb: "青/茶/红/静音轴可换；反应、彩虹、波浪、呼吸、涟漪灯效；可乱敲、点亮 WASD。" },
];

const VENT_ICONS = {
  bubbles: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="13" cy="15" r="7" fill="#6fbfa8"/><circle cx="13" cy="13" r="2" fill="#fff" opacity=".45"/><circle cx="27" cy="22" r="8" fill="#7ab0e0"/><circle cx="25" cy="19" r="2.2" fill="#fff" opacity=".4"/><circle cx="28" cy="10" r="4.5" fill="#e8b86a"/><circle cx="27" cy="9" r="1.3" fill="#fff" opacity=".5"/></svg>`,
  shred: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="8" y="6" width="24" height="10" rx="1.5" fill="#d8d2c4"/><path d="M10 18v14M14 18v11M18 18v15M22 18v10M26 18v13M30 18v12" stroke="#8b9bb0" stroke-width="2" stroke-linecap="round"/><path d="M9 16h22" stroke="#c9a66b" stroke-width="1.5"/></svg>`,
  burn: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 6c2 5-4 7-2 12 1.5 3.5 6 4 6 9a8 8 0 1 1-16 0c0-4 3-6 4-10 1-4-1-7 2-11 1 3 4 4 6 0z" fill="#e07a4a"/><path d="M20 24c1 2-1 3 0 5a3.5 3.5 0 1 1-5.5-2.8c.8-1.4 2-2 3-4 1 2 2 2 2.5 1.8z" fill="#f0c66a"/></svg>`,
  sand: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="8" width="30" height="24" rx="3" fill="#c4b089"/><path d="M8 15c4 2 8-2 12 0s8-2 12 0M8 21c4 2 8-2 12 0s8-2 12 0M8 27c4 2 8-2 12 0s8-2 12 0" fill="none" stroke="#8a7348" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="14" cy="18" rx="3.2" ry="2.4" fill="#5a4a3a"/><ellipse cx="27" cy="24" rx="2.6" ry="2" fill="#6a5540"/></svg>`,
  pond: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="3" fill="#8fd4e8"/><circle cx="20" cy="20" r="8" fill="none" stroke="#6ec4d8" stroke-width="1.6" opacity=".95"/><circle cx="20" cy="20" r="13" fill="none" stroke="#c78fd4" stroke-width="1.4" opacity=".55"/><circle cx="20" cy="20" r="17" fill="none" stroke="#7eb8a0" stroke-width="1.2" opacity=".35"/></svg>`,
  glass: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="8" y="8" width="24" height="24" rx="2" fill="#8ebcd8" opacity=".4"/><path d="M9 9h22v3.5L9 16z" fill="#e8f4fc" opacity=".45"/><path d="M12 10l16 18M10 20l18-4" stroke="#eef8ff" stroke-width="1.3" opacity=".85"/><path d="M26 12l6 4-3 12-8-3z" fill="#a8d0e8" opacity=".55"/></svg>`,
  balloons: `<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="18" cy="14" rx="8" ry="10" fill="#e08a9a"/><path d="M18 24c0 2-1 3-1 5M22 12c4 1 7 5 6 10-2 6-7 7-9 6" fill="none" stroke="#c9a66b" stroke-width="1.4"/><ellipse cx="28" cy="18" rx="5" ry="6.5" fill="#c9a66b" opacity=".85"/><path d="M28 24.5c0 1.5.5 3 .5 4.5" stroke="#8b9bb0" stroke-width="1.2"/></svg>`,
  scribble: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 26c4-10 8 2 12-6s6 8 12-2" fill="none" stroke="#e0a45a" stroke-width="2.4" stroke-linecap="round"/><path d="M10 14c5 6 7-4 12 2s7-5 10 3" fill="none" stroke="#6f9e9a" stroke-width="2" stroke-linecap="round" opacity=".85"/></svg>`,
  squeeze: `<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="20" rx="12" ry="11" fill="#e8a07a"/><ellipse cx="20" cy="20" rx="8" ry="7" fill="#f0c4a8" opacity=".55"/><circle cx="15" cy="16" r="2" fill="#fff" opacity=".45"/></svg>`,
  punch: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="5" fill="#c9a66b"/><path d="M20 6v6M20 28v6M6 20h6M28 20h6M10 10l4 4M26 26l4 4M30 10l-4 4M14 26l-4 4" stroke="#e07a4a" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  fish: `<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="22" rx="13" ry="9" fill="#b8956a"/><ellipse cx="20" cy="22" rx="7" ry="4" fill="#8a6a40" opacity=".45"/><circle cx="27" cy="19" r="1.6" fill="#3a2a18"/><path d="M8 18c-2-4 2-8 6-6" fill="#a07d52"/><rect x="17" y="8" width="3" height="10" rx="1" fill="#8a6a40"/></svg>`,
  spinner: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="3" fill="#f0c66a"/><path d="M20 8a12 12 0 0 1 12 12" fill="none" stroke="#e0a45a" stroke-width="2.4" stroke-linecap="round"/><path d="M20 32a12 12 0 0 1-12-12" fill="none" stroke="#6f9e9a" stroke-width="2.4" stroke-linecap="round"/><path d="M9 14l4 3M31 26l-4-3" stroke="#c9a66b" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  jelly: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M11 14h18l-1.5 16c-.3 2.8-3.5 5-7.5 5s-7.2-2.2-7.5-5z" fill="#e8a0c0" opacity=".9"/><path d="M12.5 18c2 1.5 5-.5 7.5 1s5.5-1 7.5.5" fill="none" stroke="#fff" stroke-width="1.4" opacity=".45"/><ellipse cx="20" cy="13" rx="10" ry="3.2" fill="#f2b8d0"/><circle cx="22" cy="10" r="3.2" fill="#e05a6a"/><path d="M24 8c1.5-2 3-1.5 3 .5" fill="none" stroke="#6a9a4a" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  drums: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="13" cy="15" r="7" fill="#e07a4a"/><circle cx="27" cy="15" r="7" fill="#c9a66b"/><circle cx="13" cy="29" r="6" fill="#6f9e9a"/><circle cx="27" cy="29" r="6" fill="#7a9fc4"/><circle cx="13" cy="15" r="3" fill="#fff" opacity=".2"/></svg>`,
  scratch: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="10" width="26" height="20" rx="3" fill="#8a9a6a"/><path d="M10 14h8M10 18h14M10 22h10" stroke="#d8e0c0" stroke-width="2" stroke-linecap="round" opacity=".55"/><path d="M18 12c4 4 6 8 4 16" fill="none" stroke="#e6eef8" stroke-width="2.2" stroke-linecap="round"/><circle cx="28" cy="28" r="3" fill="#c9a66b"/></svg>`,
  plane: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M34 22L6 10l8 14 6-2 4 8z" fill="#a8c4e0"/><path d="M34 22l-10 2L6 10" fill="none" stroke="#e6eef8" stroke-width="1.2" opacity=".5"/><path d="M20 24l-4 8" stroke="#7a9fc4" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  switches: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="8" width="12" height="7" rx="3.5" fill="#3a4658"/><circle cx="15" cy="11.5" r="2.4" fill="#c9a66b"/><rect x="22" y="7" width="11" height="14" rx="2" fill="#2a3546"/><path d="M24.5 10.5h6v3.2c0 .8-.7 1.5-1.5 1.5h-3c-.8 0-1.5-.7-1.5-1.5z" fill="#6f9e9a"/><circle cx="12" cy="28" r="6" fill="#3a4658"/><circle cx="12" cy="28" r="3.4" fill="#e07a4a"/><rect x="24" y="24" width="8" height="12" rx="1.5" fill="#2a3546"/><path d="M28 33v-7" stroke="#7a9fc4" stroke-width="2.2" stroke-linecap="round" transform="rotate(22 28 29)"/></svg>`,
  tiles: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 14c2-4 6-5 8-2 3 1 4 5 2 8-2 4-7 5-9 2-2-2-3-5-1-8z" fill="#c9a66b"/><path d="M22 8c2.2 0 4 3.2 4 7s-1.8 7-4 7-4-3.2-4-7 1.8-7 4-7z" fill="#6f9e9a"/><path d="M30 22c1.2-3 3.5-3.5 4.5-1.2 1.5 2.2-.2 5.5-2.2 7.2-2.5 2-5.2.8-5.5-1.8-.3-2.2 1.2-3.5 3.2-4.2z" fill="#e07a4a"/><path d="M10 28l5-5 5 5-5 5z" fill="#7a9fc4"/><path d="M24 30c3-1 5.5.5 5.5 2.8S27 36 24 36s-5.5-1-5.5-3.2S21 31 24 30z" fill="#d4849a"/></svg>`,
  beans: `<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="12" cy="14" rx="4.2" ry="6.2" fill="#6f8f3a" transform="rotate(-20 12 14)"/><ellipse cx="22" cy="12" rx="4" ry="6" fill="#9c3030" transform="rotate(16 22 12)"/><ellipse cx="30" cy="20" rx="3.6" ry="5.4" fill="#241c22" transform="rotate(-8 30 20)"/><ellipse cx="16" cy="26" rx="4.4" ry="6" fill="#6a4324" transform="rotate(8 16 26)"/><ellipse cx="26" cy="30" rx="3.4" ry="3.4" fill="#e06a8a"/><ellipse cx="20" cy="20" rx="2.2" ry="3.2" fill="#e8c56a" transform="rotate(-12 20 20)"/></svg>`,
  fireworks: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="2.2" fill="#f0c66a"/><path d="M20 5v6M20 29v6M5 20h6M29 20h6M9 9l4.2 4.2M26.8 26.8 31 31M31 9l-4.2 4.2M13.2 26.8 9 31" stroke="#e23d3d" stroke-width="1.8" stroke-linecap="round"/><path d="M20 12.5 21.2 16M27.5 20 24 21.2M20 27.5 18.8 24M12.5 20 16 18.8" stroke="#f0c66a" stroke-width="1.5" stroke-linecap="round"/><circle cx="11" cy="14" r="1.3" fill="#f6e7c1"/><circle cx="29" cy="15" r="1.15" fill="#e23d3d"/></svg>`,
  snowman: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="28" r="9" fill="#e8eef6"/><circle cx="20" cy="16" r="6.5" fill="#f2f6fb"/><circle cx="20" cy="7.5" r="4.2" fill="#f8fafc"/><circle cx="18.2" cy="6.5" r="0.9" fill="#2a3340"/><circle cx="21.8" cy="6.5" r="0.9" fill="#2a3340"/><path d="M20 8.2l4 1.2-4 .6z" fill="#e07a4a"/><path d="M10 18l-5 3M30 18l5 3" stroke="#8a6238" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  void: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="none" stroke="#6a5088" stroke-width="2"/><circle cx="20" cy="20" r="9" fill="none" stroke="#4a3868" stroke-width="2"/><circle cx="20" cy="20" r="4.5" fill="#0a0810"/><path d="M20 6c8 2 12 8 10 14" fill="none" stroke="#9a7ab8" stroke-width="1.4" opacity=".6"/></svg>`,
  shake: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="15" y="8" width="10" height="22" rx="2.5" fill="none" stroke="#c9a66b" stroke-width="2"/><rect x="17" y="11" width="6" height="14" rx="1" fill="#6f9e9a" opacity=".7"/><path d="M9 14c-2 2-2 8 0 10M31 14c2 2 2 8 0 10" fill="none" stroke="#e07a4a" stroke-width="2" stroke-linecap="round"/><path d="M6 16c-2 1.5-2 5 0 6.5M34 16c2 1.5 2 5 0 6.5" fill="none" stroke="#e07a4a" stroke-width="1.4" stroke-linecap="round" opacity=".55"/></svg>`,
  dice: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="8" y="10" width="18" height="18" rx="3.5" fill="#e8e0d0" transform="rotate(-12 17 19)"/><circle cx="13" cy="16" r="1.6" fill="#2a2430"/><circle cx="21" cy="16" r="1.6" fill="#2a2430"/><circle cx="17" cy="21" r="1.6" fill="#2a2430"/><circle cx="13" cy="26" r="1.6" fill="#2a2430"/><circle cx="21" cy="26" r="1.6" fill="#2a2430"/><rect x="18" y="14" width="16" height="16" rx="3.2" fill="#c9a66b" opacity=".92"/><circle cx="26" cy="22" r="1.5" fill="#1a1420"/><circle cx="22" cy="18" r="1.5" fill="#1a1420"/><circle cx="30" cy="18" r="1.5" fill="#1a1420"/><circle cx="22" cy="26" r="1.5" fill="#1a1420"/><circle cx="30" cy="26" r="1.5" fill="#1a1420"/></svg>`,
  peel: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="8" y="10" width="24" height="22" rx="3" fill="#2a3546"/><rect x="10" y="12" width="20" height="16" rx="1.5" fill="#7a9fc4" opacity=".55"/><path d="M12 14c6-1 14 2 18 8l-2 8H12z" fill="#e8eef6" opacity=".85"/><path d="M28 14c2 4 3 8 2 12" fill="none" stroke="#c9a66b" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  ice: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="9" y="12" width="10" height="10" rx="1.5" fill="#a8d4e8" opacity=".85"/><rect x="21" y="10" width="11" height="11" rx="1.5" fill="#c8e8f4"/><rect x="14" y="22" width="13" height="10" rx="1.5" fill="#8ec4dc" opacity=".9"/><path d="M11 14l6 6M23 13l6 6M16 24l8 6" stroke="#eef8ff" stroke-width="1.2" opacity=".7"/></svg>`,
  domino: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="10" width="8" height="20" rx="1.5" fill="#e8e0d0" transform="rotate(-8 11 20)"/><circle cx="11" cy="15" r="1.3" fill="#2a2430"/><circle cx="11" cy="25" r="1.3" fill="#2a2430"/><rect x="16" y="9" width="8" height="20" rx="1.5" fill="#c9a66b"/><circle cx="20" cy="14" r="1.3" fill="#1a1420"/><circle cx="20" cy="20" r="1.3" fill="#1a1420"/><circle cx="20" cy="26" r="1.3" fill="#1a1420"/><rect x="25" y="11" width="8" height="20" rx="1.5" fill="#6f9e9a" transform="rotate(12 29 21)"/></svg>`,
  dandelion: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="14" r="7" fill="#f2efe6"/><circle cx="20" cy="14" r="2.2" fill="#c9a66b"/><path d="M20 21v12" stroke="#6f9e7a" stroke-width="2" stroke-linecap="round"/><path d="M14 10l-4-3M26 10l4-3M12 16l-5 1M28 16l5 1M16 20l-3 4M24 20l3 4" stroke="#e8e0d0" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  swat: `<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="22" rx="4" ry="3" fill="#3a2a20"/><ellipse cx="12" cy="18" rx="6" ry="3.5" fill="#6a7a68" opacity=".55" transform="rotate(-25 12 18)"/><ellipse cx="28" cy="18" rx="6" ry="3.5" fill="#6a7a68" opacity=".55" transform="rotate(25 28 18)"/><circle cx="18" cy="21" r="1" fill="#e8c56a"/><circle cx="22" cy="21" r="1" fill="#e8c56a"/><path d="M20 10c0 4-2 6-2 8" stroke="#5a4a38" stroke-width="1.2"/></svg>`,
  keys: `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="10" width="28" height="20" rx="3" fill="#2a3038"/><rect x="9" y="13" width="5" height="5" rx="1" fill="#c9a66b"/><rect x="16" y="13" width="5" height="5" rx="1" fill="#6f9e9a"/><rect x="23" y="13" width="5" height="5" rx="1" fill="#e07a4a"/><rect x="10" y="21" width="20" height="5" rx="1" fill="#7a9fc4"/></svg>`,
};

let ventCat = "all";
const FISH_KEY = "pianke-fish-total";
let fishTotal = Number(localStorage.getItem(FISH_KEY) || 0) || 0;
const SHAKE_KEY = "pianke-shake-total";
let shakeTotal = Number(localStorage.getItem(SHAKE_KEY) || 0) || 0;
const DICE_KEY = "pianke-dice-total";
let diceTotal = Number(localStorage.getItem(DICE_KEY) || 0) || 0;

const STORAGE_KEY = "pianke-bubble-total";
const PUNCH_KEY = "pianke-punch-total";

let soundOn = true;
let ctx = null;
let activeTool = "dandelion";
let density = "medium";
let total = Number(localStorage.getItem(STORAGE_KEY) || 0) || 0;
let punchTotal = Number(localStorage.getItem(PUNCH_KEY) || 0) || 0;
let popped = 0;
let count = 0;
let dragging = false;
let scribbleColor = "#c9a66b";

const gallery = document.getElementById("gallery");
const toolBlurb = document.getElementById("toolBlurb");
const ventWorkspace = document.getElementById("ventWorkspace");
const ventPicker = document.getElementById("ventPicker");
const ventStage = document.getElementById("ventStage");
const ventGalleryShell = document.getElementById("ventGalleryShell");
const ventGalleryMore = document.getElementById("ventGalleryMore");
let ventReady = false;
const ventNarrowMq = window.matchMedia("(max-width: 899px)");
const soundToggle = document.getElementById("soundToggle");

function syncVentPickerMaxHeight() {
  /* PC gallery is top-stacked now; no sidebar height lock. */
  if (!ventPicker) return;
  ventPicker.style.removeProperty("--vent-picker-max");
  ventGalleryShell?.classList.remove("has-more-below");
}

function scheduleVentPickerSync() {
  syncVentPickerMaxHeight();
}

async function ensureAudio() {
  if (!ctx) ctx = createAudioContext();
  await ensureRunning(ctx);
}

function sfx(fn, ...args) {
  if (!soundOn) return;
  ensureAudio().then(() => fn(ctx, ctx.destination, ...args));
}

/* —— Gallery / tabs —— */
let randomPickBusy = false;

function filteredTools() {
  return ventCat === "all" ? TOOLS.slice() : TOOLS.filter((t) => t.cat === ventCat);
}

function galleryPeekCount() {
  // PC top gallery: 3 cols × 3 rows; H5: ~2 rows
  if (!isVentNarrow()) return 9;
  if (window.matchMedia("(min-width: 560px)").matches) return 10;
  return 8;
}

function isGalleryExpanded() {
  return Boolean(ventWorkspace?.classList.contains("is-gallery-expanded"));
}

function setGalleryExpanded(open) {
  if (!ventWorkspace) return;
  ventWorkspace.classList.toggle("is-gallery-expanded", open);
  if (ventGalleryMore) {
    const total = filteredTools().length;
    const peek = galleryPeekCount();
    const rest = Math.max(0, total - peek);
    ventGalleryMore.textContent = open ? "收起" : rest > 0 ? `展开全部（${rest}）` : "展开全部";
    ventGalleryMore.setAttribute("aria-expanded", String(open));
  }
}

function syncGalleryFold() {
  if (!ventGalleryShell || !ventGalleryMore) return;
  const total = filteredTools().length;
  const peek = galleryPeekCount();
  const foldable = total > peek;
  ventGalleryShell.classList.toggle("is-foldable", foldable);
  ventGalleryMore.hidden = !foldable;
  if (!foldable) {
    ventWorkspace?.classList.remove("is-gallery-expanded");
    ventGalleryMore.setAttribute("aria-expanded", "false");
    return;
  }
  setGalleryExpanded(isGalleryExpanded());
}

function renderGallery() {
  let list = filteredTools();
  // Collapsed peek: keep current pick visible in the first rows
  if (!isGalleryExpanded()) {
    const active = list.find((t) => t.id === activeTool);
    if (active) list = [active, ...list.filter((t) => t.id !== activeTool)];
  }
  gallery.innerHTML = list
    .map(
      (t) => `<button type="button" class="vent-card ${activeTool === t.id ? "is-active" : ""}" role="tab" data-tool="${
        t.id
      }" aria-selected="${activeTool === t.id}">
      <span class="vent-icon" aria-hidden="true">${VENT_ICONS[t.id] || ""}</span>
      <span class="vent-card-name">${t.name}</span>
    </button>`
    )
    .join("");
  syncGalleryFold();
  scheduleVentPickerSync();
}

function isVentNarrow() {
  return ventNarrowMq.matches;
}

/** H5 / 触控端：粒子与 canvas 绘制走轻量档，减轻卡顿 */
const liteAnimMq = window.matchMedia("(max-width: 899px), (pointer: coarse)");
function isLiteAnim() {
  return liteAnimMq.matches;
}

function revealPlayStage({ scroll = true } = {}) {
  if (!scroll || !ventReady || !ventStage) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  requestAnimationFrame(() => {
    ventStage.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });
}

function pickRandomTool() {
  if (randomPickBusy) return;
  const pool = filteredTools();
  if (!pool.length) return;
  let candidates = pool.filter((t) => t.id !== activeTool);
  if (!candidates.length) candidates = pool;

  const pick = candidates[(Math.random() * candidates.length) | 0];
  const cards = [...gallery.querySelectorAll(".vent-card[data-tool]")];
  if (!cards.length) {
    switchTool(pick.id, { scroll: true });
    toolBlurb.textContent = `随机到了「${pick.name}」· ${pick.blurb}`;
    return;
  }

  randomPickBusy = true;
  const randomBtn = document.getElementById("ventRandomBtn");
  randomBtn?.classList.add("is-picking");
  gallery.classList.add("is-picking");

  const flashes = 5 + ((Math.random() * 3) | 0);
  let step = 0;
  let lastEl = null;

  const tick = () => {
    if (lastEl) lastEl.classList.remove("is-flash");
    const el = cards[(Math.random() * cards.length) | 0];
    el.classList.add("is-flash");
    lastEl = el;
    sfx(playClick, 0.85 + Math.random() * 0.35);
    step += 1;
    if (step < flashes) {
      setTimeout(tick, 70 + step * 28);
      return;
    }
    if (lastEl) lastEl.classList.remove("is-flash");
    gallery.classList.remove("is-picking");
    randomBtn?.classList.remove("is-picking");
    randomPickBusy = false;
    switchTool(pick.id, { scroll: true });
    toolBlurb.textContent = `随机到了「${pick.name}」· ${pick.blurb}`;
    const landed = gallery.querySelector(`[data-tool="${pick.id}"]`);
    landed?.classList.add("is-landed");
    setTimeout(() => landed?.classList.remove("is-landed"), 700);
    sfx(playDing, 1.05 + Math.random() * 0.15);
  };

  setTimeout(tick, 60);
}

function switchTool(id, { scroll = false } = {}) {
  const prev = activeTool;
  activeTool = id;
  const tool = TOOLS.find((t) => t.id === id);
  toolBlurb.textContent = tool?.blurb || "";
  // Fold first so render puts the active card into the visible peek rows
  if (scroll) setGalleryExpanded(false);
  renderGallery();
  document.querySelectorAll(".hands-panel").forEach((p) => {
    p.hidden = p.id !== `panel-${id}`;
  });
  if (prev === "shake" && id !== "shake") stopShakeListen();
  if (prev === "pond" && id !== "pond") stopPond();
  if (prev === "beans" && id !== "beans") stopBeans();
  if (prev === "fireworks" && id !== "fireworks") stopFireworks();
  if (prev === "snowman" && id !== "snowman") stopSnowman();
  if (prev === "dandelion" && id !== "dandelion") stopDandelion();
  if (prev === "swat" && id !== "swat") stopSwat();
  if (id === "sand") resizeSand(true);
  if (id === "pond") startPond();
  if (id === "scribble") resizeScribble(true);
  if (id === "glass" && !glassBoard.childElementCount) buildGlass();
  if (id === "balloons" && !balloonSky.childElementCount) spawnBalloons(8);
  if (id === "punch" && !punchArena.querySelector(".punch-orb")) refillPunch();
  if (id === "bubbles") buildSheet();
  if (id === "drums" && !drumPad.childElementCount) buildDrums();
  if (id === "scratch") resetScratch();
  if (id === "switches" && !switchWall.childElementCount) buildSwitches();
  if (id === "tiles" && !tileBoard.childElementCount) buildTiles();
  if (id === "beans") startBeans();
  if (id === "fireworks") startFireworks();
  if (id === "snowman") startSnowman();
  if (id === "fish") updateFishMeta();
  if (id === "shake") enterShakeTool();
  if (id === "dice") enterDiceTool();
  if (id === "peel") resetPeel(true);
  if (id === "ice") buildIce();
  if (id === "domino") buildDomino();
  if (id === "dandelion") startDandelion();
  if (id === "swat") startSwat();
  if (id === "keys" && !keysBoard?.childElementCount) buildKeys();
  revealPlayStage({ scroll });
}

gallery.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-tool]");
  if (!btn) return;
  switchTool(btn.dataset.tool, { scroll: true });
});

document.getElementById("ventRandomBtn")?.addEventListener("click", () => {
  pickRandomTool();
});

ventGalleryMore?.addEventListener("click", () => {
  const next = !isGalleryExpanded();
  setGalleryExpanded(next);
  renderGallery();
  if (next) {
    ventGalleryShell?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "nearest",
    });
  }
});

document.getElementById("ventFilter").addEventListener("click", (e) => {
  if (randomPickBusy) return;
  const btn = e.target.closest("[data-cat]");
  if (!btn) return;
  ventCat = btn.dataset.cat;
  document.querySelectorAll("#ventFilter .chip").forEach((c) => {
    c.classList.toggle("is-active", c.dataset.cat === ventCat);
  });
  renderGallery();
});

ventNarrowMq.addEventListener?.("change", () => {
  syncGalleryFold();
  renderGallery();
});

soundToggle.addEventListener("click", () => {
  soundOn = !soundOn;
  soundToggle.classList.toggle("is-active", soundOn);
  soundToggle.setAttribute("aria-pressed", String(soundOn));
  soundToggle.textContent = soundOn ? "声音开" : "声音关";
});

/* —— Bubbles —— */
const grid = document.getElementById("grid");
const board = document.getElementById("board");
const sheetStat = document.getElementById("sheetStat");
const totalStat = document.getElementById("totalStat");
const bubbleComboEl = document.getElementById("bubbleCombo");
const COLS = { small: 14, medium: 10, large: 7 };
const BUBBLE_TONES = ["mint", "sky", "lilac", "peach", "butter", "rose", "aqua"];
let bubbleCombo = 0;
let bubbleComboTimer = 0;

function cols() {
  const w = board.clientWidth || 360;
  const base = COLS[density];
  if (w < 420) return Math.max(6, base - 3);
  if (w < 700) return Math.max(7, base - 1);
  return base;
}

function rowsFor(c) {
  const h = Math.max(board.clientHeight, 280);
  const cell = (board.clientWidth - 28) / c;
  return Math.max(5, Math.floor((h - 28) / (cell + 6)));
}

function updateStats() {
  sheetStat.textContent = `本张 ${popped} / ${count}`;
  totalStat.textContent = `累计 ${total}`;
}

function flashBubbleCombo() {
  if (!bubbleComboEl) return;
  if (bubbleCombo < 3) {
    bubbleComboEl.hidden = true;
    return;
  }
  bubbleComboEl.hidden = false;
  bubbleComboEl.textContent =
    bubbleCombo >= 20 ? `狂捏 ×${bubbleCombo}！` : bubbleCombo >= 10 ? `爽捏 ×${bubbleCombo}` : `连捏 ×${bubbleCombo}`;
  bubbleComboEl.classList.toggle("is-hot", bubbleCombo >= 10);
  clearTimeout(bubbleComboTimer);
  bubbleComboTimer = setTimeout(() => {
    bubbleCombo = 0;
    bubbleComboEl.hidden = true;
    bubbleComboEl.classList.remove("is-hot");
  }, 900);
}

const BUBBLE_FX = ["spray", "starburst", "confetti", "ripple", "splash", "spark", "bloom", "shatter"];

function bubbleFxOrigin(btn) {
  const rect = btn.getBoundingClientRect();
  const boardRect = board.getBoundingClientRect();
  return {
    cx: rect.left - boardRect.left + rect.width / 2,
    cy: rect.top - boardRect.top + rect.height / 2,
    hue: btn.dataset.hue || "190",
    jumbo: btn.classList.contains("is-jumbo"),
  };
}

function appendBubbleFx(el, life = 520) {
  board.appendChild(el);
  setTimeout(() => el.remove(), life);
}

function spawnBubbleFx(btn) {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

  const { cx, cy, hue, jumbo } = bubbleFxOrigin(btn);
  let kind = BUBBLE_FX[(Math.random() * BUBBLE_FX.length) | 0];
  if (jumbo && Math.random() < 0.55) kind = Math.random() < 0.5 ? "shatter" : "starburst";
  if (bubbleCombo >= 12 && Math.random() < 0.35) kind = Math.random() < 0.5 ? "confetti" : "bloom";

  const place = (el) => {
    el.style.left = `${cx}px`;
    el.style.top = `${cy}px`;
    el.style.setProperty("--fhue", hue);
  };

  if (kind === "spray") {
    const n = jumbo ? 8 : 4 + ((Math.random() * 3) | 0);
    for (let i = 0; i < n; i++) {
      const f = document.createElement("span");
      f.className = "bubble-fx bubble-fleck";
      place(f);
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.45;
      const dist = 14 + Math.random() * 26;
      f.style.setProperty("--fx", `${Math.cos(ang) * dist}px`);
      f.style.setProperty("--fy", `${Math.sin(ang) * dist}px`);
      appendBubbleFx(f, 420);
    }
    return;
  }

  if (kind === "starburst") {
    const n = jumbo ? 10 : 6;
    for (let i = 0; i < n; i++) {
      const ray = document.createElement("span");
      ray.className = "bubble-fx bubble-ray";
      place(ray);
      const ang = (360 / n) * i + Math.random() * 12;
      ray.style.setProperty("--rot", `${ang}deg`);
      ray.style.setProperty("--len", `${18 + Math.random() * (jumbo ? 28 : 16)}px`);
      ray.style.animationDelay = `${(i * 0.012).toFixed(3)}s`;
      appendBubbleFx(ray, 480);
    }
    return;
  }

  if (kind === "confetti") {
    const n = jumbo ? 12 : 7;
    for (let i = 0; i < n; i++) {
      const bit = document.createElement("span");
      bit.className = "bubble-fx bubble-confetti";
      place(bit);
      const ang = Math.random() * Math.PI * 2;
      const dist = 18 + Math.random() * 34;
      bit.style.setProperty("--fx", `${Math.cos(ang) * dist}px`);
      bit.style.setProperty("--fy", `${Math.sin(ang) * dist - 8}px`);
      bit.style.setProperty("--spin", `${(Math.random() * 480 - 240).toFixed(0)}deg`);
      bit.style.setProperty("--fhue", String((Number(hue) + i * 40) % 360));
      bit.style.width = `${3 + Math.random() * 5}px`;
      bit.style.height = `${5 + Math.random() * 8}px`;
      appendBubbleFx(bit, 560);
    }
    return;
  }

  if (kind === "ripple") {
    const rings = jumbo ? 3 : 2;
    for (let i = 0; i < rings; i++) {
      const ring = document.createElement("span");
      ring.className = "bubble-fx bubble-ripple";
      place(ring);
      ring.style.setProperty("--scale", jumbo ? "2.4" : "1.85");
      ring.style.animationDelay = `${(i * 0.08).toFixed(2)}s`;
      appendBubbleFx(ring, 620);
    }
    return;
  }

  if (kind === "splash") {
    const n = jumbo ? 9 : 5;
    for (let i = 0; i < n; i++) {
      const drop = document.createElement("span");
      drop.className = "bubble-fx bubble-splash";
      place(drop);
      const dx = (Math.random() - 0.5) * (jumbo ? 48 : 32);
      const dy = -(16 + Math.random() * (jumbo ? 42 : 28));
      drop.style.setProperty("--fx", `${dx}px`);
      drop.style.setProperty("--fy", `${dy}px`);
      drop.style.setProperty("--rot", `${(Math.random() * 50 - 25).toFixed(1)}deg`);
      appendBubbleFx(drop, 500);
    }
    return;
  }

  if (kind === "spark") {
    const n = jumbo ? 8 : 5;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = "bubble-fx bubble-spark";
      place(s);
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.3;
      const dist = 10 + Math.random() * 20;
      s.style.setProperty("--fx", `${Math.cos(ang) * dist}px`);
      s.style.setProperty("--fy", `${Math.sin(ang) * dist}px`);
      s.style.setProperty("--rot", `${(ang * 180) / Math.PI}deg`);
      appendBubbleFx(s, 380);
    }
    return;
  }

  if (kind === "bloom") {
    const bloom = document.createElement("span");
    bloom.className = "bubble-fx bubble-bloom";
    place(bloom);
    bloom.style.setProperty("--bloom", jumbo ? "58px" : "36px");
    appendBubbleFx(bloom, 520);
    return;
  }

  // shatter
  const n = jumbo ? 9 : 5;
  for (let i = 0; i < n; i++) {
    const shard = document.createElement("span");
    shard.className = "bubble-fx bubble-shard";
    place(shard);
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.5;
    const dist = 16 + Math.random() * 30;
    shard.style.setProperty("--fx", `${Math.cos(ang) * dist}px`);
    shard.style.setProperty("--fy", `${Math.sin(ang) * dist}px`);
    shard.style.setProperty("--spin", `${(Math.random() * 220 - 110).toFixed(0)}deg`);
    shard.style.setProperty("--skew", `${(Math.random() * 40 - 20).toFixed(1)}deg`);
    appendBubbleFx(shard, 540);
  }
}

function popBubble(btn) {
  if (!btn || btn.classList.contains("is-popped")) return;
  btn.classList.add("is-popped", "is-bursting");
  popped += 1;
  total += 1;
  localStorage.setItem(STORAGE_KEY, String(total));
  updateStats();

  bubbleCombo += 1;
  flashBubbleCombo();
  spawnBubbleFx(btn);

  const jumbo = btn.classList.contains("is-jumbo");
  const pitch = jumbo ? 0.55 + Math.random() * 0.2 : 0.85 + Math.random() * 0.45;
  sfx(playPop, pitch);
  if (jumbo) sfx(playDing, 1.15 + Math.random() * 0.2);
  else if (bubbleCombo > 0 && bubbleCombo % 8 === 0) sfx(playClick);

  setTimeout(() => btn.classList.remove("is-bursting"), 380);
  if (popped >= count) setTimeout(buildSheet, 520);
}

function buildSheet() {
  const c = cols();
  const r = rowsFor(c);
  count = c * r;
  popped = 0;
  bubbleCombo = 0;
  if (bubbleComboEl) bubbleComboEl.hidden = true;
  grid.style.gridTemplateColumns = `repeat(${c}, 1fr)`;
  grid.innerHTML = "";
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const b = document.createElement("button");
    b.type = "button";
    const tone = BUBBLE_TONES[(Math.random() * BUBBLE_TONES.length) | 0];
    const hueMap = { mint: 160, sky: 200, lilac: 270, peach: 20, butter: 48, rose: 340, aqua: 185 };
    b.dataset.hue = String(hueMap[tone] || 190);
    b.className = `bubble tone-${tone}`;
    if (Math.random() < 0.045) b.classList.add("is-jumbo");
    if (Math.random() < 0.03) b.classList.add("is-shiny");
    b.style.setProperty("--pop-delay", `${(Math.random() * 0.08).toFixed(2)}s`);
    b.setAttribute("aria-label", b.classList.contains("is-jumbo") ? "大金泡" : "捏泡泡");
    frag.appendChild(b);
  }
  grid.appendChild(frag);
  updateStats();
}

function bubbleFromPoint(x, y) {
  const el = document.elementFromPoint(x, y);
  return el?.classList?.contains("bubble") ? el : el?.closest?.(".bubble");
}

/** H5: vertical pan scrolls the page; lock into play only after a clear non-vertical gesture. */
function bindPanSafePointer(el, { onDown, onMove, onUp, onCancel } = {}) {
  if (!el) return;
  let gesture = null;
  const unlock = () => el.classList.remove("is-pointer-locked");

  el.addEventListener("pointerdown", (e) => {
    if (e.button != null && e.button !== 0) return;
    gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, locked: false };
    onDown?.(e, gesture);
  });

  el.addEventListener("pointermove", (e) => {
    if (!gesture || e.pointerId !== gesture.id) return;
    if (!gesture.locked) {
      const dx = e.clientX - gesture.x;
      const dy = e.clientY - gesture.y;
      const adx = Math.abs(dx);
      const ady = Math.abs(dy);
      if (adx < 9 && ady < 9) return;
      // Mostly vertical → let the page scroll
      if (ady > adx * 1.1) {
        gesture = null;
        unlock();
        onCancel?.(e);
        return;
      }
      gesture.locked = true;
      el.classList.add("is-pointer-locked");
      try {
        el.setPointerCapture?.(e.pointerId);
      } catch (_) {
        /* ignore */
      }
    }
    onMove?.(e, gesture);
  });

  const end = (e) => {
    if (!gesture || e.pointerId !== gesture.id) return;
    const g = gesture;
    gesture = null;
    unlock();
    onUp?.(e, g);
  };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
}

bindPanSafePointer(board, {
  onDown(e) {
    dragging = true;
    popBubble(e.target.closest?.(".bubble") || bubbleFromPoint(e.clientX, e.clientY));
  },
  onMove(e) {
    if (!dragging) return;
    popBubble(bubbleFromPoint(e.clientX, e.clientY));
  },
  onUp() {
    dragging = false;
  },
  onCancel() {
    dragging = false;
  },
});

document.getElementById("density").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-density]");
  if (!btn) return;
  density = btn.dataset.density;
  document.querySelectorAll("#density [data-density]").forEach((c) => {
    c.classList.toggle("is-active", c.dataset.density === density);
  });
  buildSheet();
});
document.getElementById("newSheet").addEventListener("click", buildSheet);

/* —— Shred queue —— */
const worry = document.getElementById("worry");
const shredPaper = document.getElementById("shredPaper");
const shredBits = document.getElementById("shredBits");
const shredQueueEl = document.getElementById("shredQueue");
const shredStat = document.getElementById("shredStat");
const shredQueue = [];
let shredBusy = false;
let shredAuto = false;
let shredDone = 0;
const SHRED_CYCLE_MS = 3600;

function renderShredQueue() {
  shredStat.textContent = shredQueue.length
    ? `待撕 ${shredQueue.length} 条 · 已撕 ${shredDone}`
    : shredDone
      ? `清单空了 · 已撕 ${shredDone}`
      : "清单 0 条 · 先写几条加进来";
  shredQueueEl.innerHTML = shredQueue
    .map(
      (t, i) => `<li class="vent-queue-item">
      <span class="vent-queue-text">${escapeHtml(t)}</span>
      <button type="button" class="btn btn-ghost vent-queue-go" data-i="${i}" ${
        shredBusy || shredAuto ? "disabled" : ""
      }>撕这条</button>
    </li>`
    )
    .join("");
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function addShredItem() {
  const text = worry.value.trim();
  if (!text) return worry.focus();
  if (shredQueue.length >= 30) return;
  shredQueue.push(text);
  worry.value = "";
  renderShredQueue();
  worry.focus();
}

function playShredAnim(text) {
  return new Promise((resolve) => {
    shredPaper.textContent = text;
    shredPaper.classList.remove("is-gone", "is-tearing");
    shredBits.innerHTML = "";

    setTimeout(() => {
      shredPaper.classList.add("is-tearing");
      sfx(playShred);
    }, 700);

    setTimeout(() => {
      shredPaper.classList.add("is-gone");
      for (let i = 0; i < 22; i++) {
        const bit = document.createElement("span");
        bit.className = "shred-bit";
        bit.style.left = `${10 + Math.random() * 80}%`;
        bit.style.top = `${18 + Math.random() * 28}%`;
        bit.style.setProperty("--rot", `${(Math.random() * 100 - 50).toFixed(1)}deg`);
        bit.style.animationDelay = `${(i * 0.04 + Math.random() * 0.25).toFixed(2)}s`;
        shredBits.appendChild(bit);
      }
    }, 1400);

    setTimeout(resolve, SHRED_CYCLE_MS);
  });
}

async function shredOne(index = 0) {
  if (shredBusy || !shredQueue.length) return;
  if (index < 0 || index >= shredQueue.length) index = 0;
  shredBusy = true;
  renderShredQueue();
  const [text] = shredQueue.splice(index, 1);
  renderShredQueue();
  await playShredAnim(text);
  shredDone += 1;
  shredBusy = false;
  renderShredQueue();
  if (shredAuto) {
    if (shredQueue.length) shredOne(0);
    else shredAuto = false;
  }
}

function playShredBundleAnim(items) {
  return new Promise((resolve) => {
    const n = items.length;
    const preview = items
      .slice(0, 4)
      .map((t) => `· ${t}`)
      .join("\n");
    shredPaper.innerHTML = "";
    shredPaper.textContent = n > 4 ? `${preview}\n…共 ${n} 条` : preview || `${n} 条`;
    shredPaper.classList.add("is-bundle");
    shredPaper.classList.remove("is-gone", "is-tearing");
    shredBits.innerHTML = "";
    shredQueueEl.classList.add("is-flushing");

    setTimeout(() => {
      shredPaper.classList.add("is-tearing");
      sfx(playShred);
      sfx(playWhoosh, 0.85);
    }, 500);

    setTimeout(() => {
      shredPaper.classList.add("is-gone");
      const bits = Math.min(48, 18 + n * 3);
      for (let i = 0; i < bits; i++) {
        const bit = document.createElement("span");
        bit.className = "shred-bit";
        bit.style.left = `${6 + Math.random() * 88}%`;
        bit.style.top = `${10 + Math.random() * 40}%`;
        bit.style.setProperty("--rot", `${(Math.random() * 120 - 60).toFixed(1)}deg`);
        bit.style.animationDelay = `${(i * 0.02 + Math.random() * 0.2).toFixed(2)}s`;
        shredBits.appendChild(bit);
      }
      sfx(playShred);
    }, 1100);

    setTimeout(() => {
      shredPaper.classList.remove("is-bundle");
      shredQueueEl.classList.remove("is-flushing");
      resolve();
    }, 2800);
  });
}

async function shredBundle() {
  if (shredBusy) return;
  if (!shredQueue.length && worry.value.trim()) addShredItem();
  if (!shredQueue.length) return worry.focus();
  shredAuto = false;
  shredBusy = true;
  const items = shredQueue.splice(0, shredQueue.length);
  const n = items.length;
  renderShredQueue();
  await playShredBundleAnim(items);
  shredDone += n;
  shredBusy = false;
  renderShredQueue();
}

document.getElementById("shredAdd").addEventListener("click", addShredItem);
document.getElementById("shredNext").addEventListener("click", () => {
  shredAuto = false;
  if (!shredQueue.length) {
    addShredItem();
    if (shredQueue.length) shredOne(0);
    return;
  }
  shredOne(0);
});
document.getElementById("shredBundle").addEventListener("click", shredBundle);
document.getElementById("shredAll").addEventListener("click", () => {
  if (!shredQueue.length && worry.value.trim()) addShredItem();
  if (!shredQueue.length) return worry.focus();
  shredAuto = true;
  if (!shredBusy) shredOne(0);
});
document.getElementById("shredClear").addEventListener("click", () => {
  if (shredBusy) return;
  shredAuto = false;
  shredQueue.length = 0;
  renderShredQueue();
});
shredQueueEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-i]");
  if (!btn || shredBusy) return;
  shredAuto = false;
  shredOne(Number(btn.dataset.i));
});
worry.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addShredItem();
  }
});

/* —— Burn queue —— */
const burnText = document.getElementById("burnText");
const burnNote = document.getElementById("burnNote");
const burnStage = document.getElementById("burnStage");
const burnFlames = document.getElementById("burnFlames");
const burnEmbers = document.getElementById("burnEmbers");
const burnSmoke = document.getElementById("burnSmoke");
const burnAsh = document.getElementById("burnAsh");
const burnQueueEl = document.getElementById("burnQueue");
const burnStat = document.getElementById("burnStat");
const burnQueue = [];
let burnBusy = false;
let burnAuto = false;
let burnDone = 0;
const BURN_CYCLE_MS = 4800;
const FLAME_SIZES = ["is-small", "is-wide", "is-tall", ""];

function clearBurnFx() {
  burnFlames.innerHTML = "";
  if (burnEmbers) burnEmbers.innerHTML = "";
  if (burnSmoke) burnSmoke.innerHTML = "";
  burnAsh.innerHTML = "";
}

function setBurnLit(on) {
  burnStage?.classList.toggle("is-lit", on);
}

function spawnBurnFire({ flames = 14, embers = 18, smoke = 6, intense = false } = {}) {
  clearBurnFx();
  const flameN = intense ? Math.min(42, flames) : flames;
  for (let i = 0; i < flameN; i++) {
    const f = document.createElement("span");
    const size = FLAME_SIZES[(Math.random() * FLAME_SIZES.length) | 0];
    f.className = size ? `flame ${size}` : "flame";
    const left = intense ? 8 + Math.random() * 84 : 16 + Math.random() * 68;
    f.style.left = `${left}%`;
    f.style.setProperty("--delay", `${(Math.random() * 0.85).toFixed(2)}s`);
    f.style.setProperty("--life", `${(1.6 + Math.random() * 1.4).toFixed(2)}s`);
    f.style.setProperty("--sway", `${(5 + Math.random() * 12).toFixed(1)}deg`);
    f.style.setProperty("--drift", `${(Math.random() * 10 - 5).toFixed(1)}px`);
    f.style.setProperty("--rise", `${(-(55 + Math.random() * 55)).toFixed(0)}px`);
    if (Math.random() < 0.35) f.style.bottom = `${18 + Math.random() * 10}%`;
    burnFlames.appendChild(f);
  }

  if (burnEmbers) {
    for (let i = 0; i < embers; i++) {
      const e = document.createElement("span");
      e.className = "burn-ember";
      e.style.left = `${(intense ? 10 : 18) + Math.random() * (intense ? 80 : 64)}%`;
      e.style.setProperty("--delay", `${(Math.random() * 1.2).toFixed(2)}s`);
      e.style.setProperty("--life", `${(1.2 + Math.random() * 1.4).toFixed(2)}s`);
      e.style.setProperty("--ex", `${(Math.random() * 50 - 25).toFixed(1)}px`);
      e.style.setProperty("--ey", `${(-(70 + Math.random() * 80)).toFixed(0)}px`);
      if (Math.random() < 0.4) {
        e.style.width = "2px";
        e.style.height = "2px";
        e.style.background = "#ff9a40";
      }
      burnEmbers.appendChild(e);
    }
  }

  if (burnSmoke) {
    for (let i = 0; i < smoke; i++) {
      const s = document.createElement("span");
      s.className = "burn-smoke-puff";
      s.style.left = `${20 + Math.random() * 60}%`;
      s.style.setProperty("--delay", `${(0.2 + Math.random() * 1).toFixed(2)}s`);
      s.style.setProperty("--life", `${(2 + Math.random() * 1.6).toFixed(2)}s`);
      s.style.setProperty("--sw", `${(22 + Math.random() * 36).toFixed(0)}px`);
      s.style.setProperty("--sh", `${(28 + Math.random() * 40).toFixed(0)}px`);
      s.style.setProperty("--sx", `${(Math.random() * 60 - 30).toFixed(1)}px`);
      s.style.setProperty("--sy", `${(-(80 + Math.random() * 70)).toFixed(0)}px`);
      burnSmoke.appendChild(s);
    }
  }
}

function spawnBurnAsh(n = 18) {
  burnAsh.innerHTML = "";
  for (let i = 0; i < n; i++) {
    const a = document.createElement("span");
    a.className = "ash";
    a.style.left = `${10 + Math.random() * 80}%`;
    a.style.animationDelay = `${(i * 0.04 + Math.random() * 0.3).toFixed(2)}s`;
    a.style.width = `${3 + Math.random() * 4}px`;
    a.style.height = a.style.width;
    burnAsh.appendChild(a);
  }
}

function renderBurnQueue() {
  burnStat.textContent = burnQueue.length
    ? `待烧 ${burnQueue.length} 条 · 已烧 ${burnDone}`
    : burnDone
      ? `清单空了 · 已烧 ${burnDone}`
      : "清单 0 条 · 先写几条加进来";
  burnQueueEl.innerHTML = burnQueue
    .map(
      (t, i) => `<li class="vent-queue-item">
      <span class="vent-queue-text">${escapeHtml(t)}</span>
      <button type="button" class="btn btn-ghost vent-queue-go" data-i="${i}" ${
        burnBusy || burnAuto ? "disabled" : ""
      }>烧这条</button>
    </li>`
    )
    .join("");
}

function addBurnItem() {
  const text = burnText.value.trim();
  if (!text) return burnText.focus();
  if (burnQueue.length >= 30) return;
  burnQueue.push(text);
  burnText.value = "";
  renderBurnQueue();
  burnText.focus();
}

function playBurnAnim(text) {
  return new Promise((resolve) => {
    burnNote.textContent = text;
    burnNote.classList.remove("is-gone", "is-burning", "is-charred", "is-bundle");
    clearBurnFx();
    setBurnLit(false);

    setTimeout(() => {
      burnNote.classList.add("is-burning");
      setBurnLit(true);
      sfx(playBurn, 0.9 + Math.random() * 0.25);
      spawnBurnFire({ flames: 16, embers: 20, smoke: 7 });
    }, 550);

    setTimeout(() => burnNote.classList.add("is-charred"), 1750);

    setTimeout(() => {
      burnNote.classList.add("is-gone");
      setBurnLit(false);
      burnFlames.innerHTML = "";
      if (burnEmbers) burnEmbers.innerHTML = "";
      if (burnSmoke) burnSmoke.innerHTML = "";
      spawnBurnAsh(20);
    }, 2850);

    setTimeout(resolve, BURN_CYCLE_MS);
  });
}

async function burnOne(index = 0) {
  if (burnBusy || !burnQueue.length) return;
  if (index < 0 || index >= burnQueue.length) index = 0;
  burnBusy = true;
  renderBurnQueue();
  const [text] = burnQueue.splice(index, 1);
  renderBurnQueue();
  await playBurnAnim(text);
  burnDone += 1;
  burnBusy = false;
  renderBurnQueue();
  if (burnAuto) {
    if (burnQueue.length) burnOne(0);
    else burnAuto = false;
  }
}

function playBurnBundleAnim(items) {
  return new Promise((resolve) => {
    const n = items.length;
    const preview = items
      .slice(0, 4)
      .map((t) => `· ${t}`)
      .join("\n");
    burnNote.textContent = n > 4 ? `${preview}\n…共 ${n} 条` : preview || `${n} 条`;
    burnNote.classList.add("is-bundle");
    burnNote.classList.remove("is-gone", "is-burning", "is-charred");
    clearBurnFx();
    setBurnLit(false);
    burnQueueEl.classList.add("is-flushing");

    setTimeout(() => {
      burnNote.classList.add("is-burning");
      setBurnLit(true);
      sfx(playBurn, 1 + Math.random() * 0.25);
      spawnBurnFire({
        flames: Math.min(36, 18 + n * 2),
        embers: Math.min(40, 22 + n * 2),
        smoke: Math.min(14, 8 + n),
        intense: true,
      });
    }, 480);

    setTimeout(() => burnNote.classList.add("is-charred"), 1550);

    setTimeout(() => {
      burnNote.classList.add("is-gone");
      setBurnLit(false);
      burnFlames.innerHTML = "";
      if (burnEmbers) burnEmbers.innerHTML = "";
      if (burnSmoke) burnSmoke.innerHTML = "";
      spawnBurnAsh(Math.min(42, 20 + n * 2));
      sfx(playBurn, 0.7 + Math.random() * 0.2);
    }, 2500);

    setTimeout(() => {
      burnNote.classList.remove("is-bundle");
      burnQueueEl.classList.remove("is-flushing");
      resolve();
    }, 4200);
  });
}

async function burnBundle() {
  if (burnBusy) return;
  if (!burnQueue.length && burnText.value.trim()) addBurnItem();
  if (!burnQueue.length) return burnText.focus();
  burnAuto = false;
  burnBusy = true;
  const items = burnQueue.splice(0, burnQueue.length);
  const n = items.length;
  renderBurnQueue();
  await playBurnBundleAnim(items);
  burnDone += n;
  burnBusy = false;
  renderBurnQueue();
}

document.getElementById("burnAdd").addEventListener("click", addBurnItem);
document.getElementById("burnNext").addEventListener("click", () => {
  burnAuto = false;
  if (!burnQueue.length) {
    addBurnItem();
    if (burnQueue.length) burnOne(0);
    return;
  }
  burnOne(0);
});
document.getElementById("burnBundle").addEventListener("click", burnBundle);
document.getElementById("burnAll").addEventListener("click", () => {
  if (!burnQueue.length && burnText.value.trim()) addBurnItem();
  if (!burnQueue.length) return burnText.focus();
  burnAuto = true;
  if (!burnBusy) burnOne(0);
});
document.getElementById("burnClear").addEventListener("click", () => {
  if (burnBusy) return;
  burnAuto = false;
  burnQueue.length = 0;
  renderBurnQueue();
});
burnQueueEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-i]");
  if (!btn || burnBusy) return;
  burnAuto = false;
  burnOne(Number(btn.dataset.i));
});
burnText.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addBurnItem();
  }
});

renderShredQueue();
renderBurnQueue();

/* —— Sand —— */
const sandCanvas = document.getElementById("sandCanvas");
const sandCtx = sandCanvas.getContext("2d");
const sandStones = [];
let sandDrawing = false;
let sandLast = null;
let sandDragStone = null;
let sandSfxAt = 0;
let sandBase = null;

function resizeSand(fill) {
  const stage = sandCanvas.parentElement;
  const pad = 24;
  const rect = stage.getBoundingClientRect();
  const w = Math.max(120, Math.floor(rect.width - pad));
  const h = Math.min(420, Math.max(280, Math.floor(window.innerHeight * 0.42)));
  if (sandCanvas.width !== w || sandCanvas.height !== h) {
    sandCanvas.width = w;
    sandCanvas.height = h;
    fillSand(true, false);
  } else if (fill) {
    fillSand(true, false);
  }
}

function paintSandBase() {
  const w = sandCanvas.width;
  const h = sandCanvas.height;
  const g = sandCtx.createRadialGradient(w * 0.35, h * 0.25, 0, w * 0.5, h * 0.55, Math.max(w, h) * 0.75);
  g.addColorStop(0, "#d8c49a");
  g.addColorStop(0.45, "#c4b089");
  g.addColorStop(1, "#a89068");
  sandCtx.fillStyle = g;
  sandCtx.fillRect(0, 0, w, h);

  const img = sandCtx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const px = (i / 4) % w;
    const py = Math.floor(i / 4 / w);
    const grain = (Math.random() - 0.5) * 22;
    const wave = Math.sin(px * 0.04 + py * 0.02) * 3 + Math.sin(px * 0.01 - py * 0.03) * 2;
    d[i] = Math.min(255, Math.max(0, d[i] + grain + wave));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + grain * 0.9 + wave * 0.7));
    d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + grain * 0.55 + wave * 0.4));
  }
  sandCtx.putImageData(img, 0, 0);
  sandBase = sandCtx.getImageData(0, 0, w, h);
}

function seedSandStones(count = 3 + Math.floor(Math.random() * 2)) {
  sandStones.length = 0;
  const w = sandCanvas.width;
  const h = sandCanvas.height;
  for (let i = 0; i < count; i++) {
    const r = 14 + Math.random() * 18;
    let x;
    let y;
    let ok = false;
    for (let tries = 0; tries < 30; tries++) {
      x = r + 24 + Math.random() * (w - r * 2 - 48);
      y = r + 24 + Math.random() * (h - r * 2 - 48);
      ok = sandStones.every((s) => Math.hypot(s.x - x, s.y - y) > s.r + r + 18);
      if (ok) break;
    }
    if (!ok) continue;
    sandStones.push({
      x,
      y,
      r,
      tilt: (Math.random() - 0.5) * 0.5,
      tone: 0.85 + Math.random() * 0.25,
      moss: Math.random() > 0.45,
    });
  }
}

function drawOneStone(s) {
  sandCtx.save();
  sandCtx.translate(s.x, s.y);
  sandCtx.rotate(s.tilt);
  sandCtx.scale(1, 0.78);
  const shadow = sandCtx.createRadialGradient(2, 6, s.r * 0.2, 4, 10, s.r * 1.35);
  shadow.addColorStop(0, "rgba(40, 28, 16, 0.35)");
  shadow.addColorStop(1, "rgba(40, 28, 16, 0)");
  sandCtx.fillStyle = shadow;
  sandCtx.beginPath();
  sandCtx.ellipse(4, 10, s.r * 1.05, s.r * 0.75, 0, 0, Math.PI * 2);
  sandCtx.fill();

  const body = sandCtx.createRadialGradient(-s.r * 0.35, -s.r * 0.4, s.r * 0.1, 0, 0, s.r);
  const t = s.tone;
  body.addColorStop(0, `rgb(${Math.floor(120 * t)}, ${Math.floor(108 * t)}, ${Math.floor(96 * t)})`);
  body.addColorStop(0.55, `rgb(${Math.floor(78 * t)}, ${Math.floor(70 * t)}, ${Math.floor(62 * t)})`);
  body.addColorStop(1, `rgb(${Math.floor(48 * t)}, ${Math.floor(42 * t)}, ${Math.floor(38 * t)})`);
  sandCtx.fillStyle = body;
  sandCtx.beginPath();
  sandCtx.ellipse(0, 0, s.r, s.r * 0.92, 0, 0, Math.PI * 2);
  sandCtx.fill();

  sandCtx.strokeStyle = "rgba(255, 240, 210, 0.18)";
  sandCtx.lineWidth = 1.5;
  sandCtx.beginPath();
  sandCtx.ellipse(-s.r * 0.2, -s.r * 0.35, s.r * 0.45, s.r * 0.28, -0.4, 0, Math.PI * 2);
  sandCtx.stroke();

  if (s.moss) {
    sandCtx.fillStyle = "rgba(90, 120, 70, 0.45)";
    sandCtx.beginPath();
    sandCtx.ellipse(s.r * 0.15, s.r * 0.25, s.r * 0.35, s.r * 0.22, 0.3, 0, Math.PI * 2);
    sandCtx.fill();
    sandCtx.fillStyle = "rgba(70, 100, 55, 0.35)";
    sandCtx.beginPath();
    sandCtx.ellipse(-s.r * 0.25, s.r * 0.1, s.r * 0.22, s.r * 0.14, -0.2, 0, Math.PI * 2);
    sandCtx.fill();
  }
  sandCtx.restore();
}

function drawSandStones() {
  for (const s of sandStones) drawOneStone(s);
}

function snapshotSand() {
  sandBase = sandCtx.getImageData(0, 0, sandCanvas.width, sandCanvas.height);
}

function restoreSandBase() {
  if (sandBase) sandCtx.putImageData(sandBase, 0, 0);
}

function fillSand(reseeds = true, withSound = false) {
  paintSandBase();
  if (reseeds) seedSandStones();
  drawSandStones();
  if (withSound) sfx(playWhoosh, 0.55);
}

function hitSandStone(x, y) {
  for (let i = sandStones.length - 1; i >= 0; i--) {
    const s = sandStones[i];
    if (Math.hypot(s.x - x, s.y - y) <= s.r + 4) return s;
  }
  return null;
}

function rakeSegment(x0, y0, x1, y1) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dist = Math.hypot(dx, dy);
  if (dist < 1.2) return;
  const ux = dx / dist;
  const uy = dy / dist;
  const px = -uy;
  const py = ux;
  const teeth = 5;
  const half = ((teeth - 1) / 2) * 5.2;

  sandCtx.lineCap = "round";
  sandCtx.lineJoin = "round";

  for (let i = 0; i < teeth; i++) {
    const off = -half + i * 5.2;
    const ox = px * off;
    const oy = py * off;
    const jitter = (Math.random() - 0.5) * 0.8;

    sandCtx.strokeStyle = "rgba(72, 54, 32, 0.38)";
    sandCtx.lineWidth = 2.4;
    sandCtx.beginPath();
    sandCtx.moveTo(x0 + ox + px * jitter, y0 + oy + py * jitter);
    sandCtx.lineTo(x1 + ox + px * jitter, y1 + oy + py * jitter);
    sandCtx.stroke();

    sandCtx.strokeStyle = "rgba(236, 220, 180, 0.28)";
    sandCtx.lineWidth = 1.2;
    sandCtx.beginPath();
    sandCtx.moveTo(x0 + ox + px * 1.6, y0 + oy + py * 1.6);
    sandCtx.lineTo(x1 + ox + px * 1.6, y1 + oy + py * 1.6);
    sandCtx.stroke();
  }

  sandCtx.fillStyle = "rgba(210, 190, 150, 0.12)";
  sandCtx.beginPath();
  sandCtx.arc(x1, y1, 3.2, 0, Math.PI * 2);
  sandCtx.fill();
}

function rakeSandTo(x, y) {
  if (!sandLast) {
    sandLast = { x, y };
    return;
  }
  const steps = Math.max(1, Math.floor(Math.hypot(x - sandLast.x, y - sandLast.y) / 6));
  for (let i = 1; i <= steps; i++) {
    const t0 = (i - 1) / steps;
    const t1 = i / steps;
    rakeSegment(
      sandLast.x + (x - sandLast.x) * t0,
      sandLast.y + (y - sandLast.y) * t0,
      sandLast.x + (x - sandLast.x) * t1,
      sandLast.y + (y - sandLast.y) * t1
    );
  }
  sandLast = { x, y };
  const now = performance.now();
  if (now - sandSfxAt > 70) {
    sandSfxAt = now;
    sfx(playSandRake, 0.85 + Math.random() * 0.3);
  }
}

function strokeSandPath(points, closeLoop = false) {
  if (points.length < 2) return;
  for (let i = 1; i < points.length; i++) {
    rakeSegment(points[i - 1].x, points[i - 1].y, points[i].x, points[i].y);
  }
  if (closeLoop) {
    const a = points[points.length - 1];
    const b = points[0];
    rakeSegment(a.x, a.y, b.x, b.y);
  }
}

function patternWaves() {
  paintSandBase();
  const w = sandCanvas.width;
  const h = sandCanvas.height;
  const rows = Math.max(6, Math.floor(h / 28));
  for (let r = 0; r < rows; r++) {
    const y = 20 + (r / Math.max(1, rows - 1)) * (h - 40);
    const pts = [];
    const amp = 10 + (r % 3) * 4;
    for (let x = 16; x <= w - 16; x += 8) {
      pts.push({ x, y: y + Math.sin(x * 0.035 + r * 0.7) * amp });
    }
    strokeSandPath(pts);
  }
  snapshotSand();
  drawSandStones();
  sfx(playSandRake, 0.7);
}

function patternSpiral() {
  paintSandBase();
  const cx = sandCanvas.width * 0.5;
  const cy = sandCanvas.height * 0.5;
  const maxR = Math.min(cx, cy) - 28;
  const pts = [];
  for (let a = 0; a < Math.PI * 10; a += 0.12) {
    const r = (a / (Math.PI * 10)) * maxR;
    pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * 0.92 });
  }
  strokeSandPath(pts);
  snapshotSand();
  drawSandStones();
  sfx(playSandRake, 0.75);
}

function patternCircles() {
  paintSandBase();
  const cx = sandCanvas.width * (0.42 + Math.random() * 0.16);
  const cy = sandCanvas.height * (0.4 + Math.random() * 0.2);
  const maxR = Math.min(cx, cy, sandCanvas.width - cx, sandCanvas.height - cy) - 18;
  for (let r = 18; r < maxR; r += 14) {
    const pts = [];
    const steps = Math.max(24, Math.floor((Math.PI * 2 * r) / 8));
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * 0.94 });
    }
    strokeSandPath(pts, true);
  }
  snapshotSand();
  drawSandStones();
  sfx(playSandRake, 0.8);
}

function addSandStone() {
  const w = sandCanvas.width;
  const h = sandCanvas.height;
  const r = 12 + Math.random() * 16;
  let x;
  let y;
  let ok = false;
  for (let tries = 0; tries < 40; tries++) {
    x = r + 20 + Math.random() * (w - r * 2 - 40);
    y = r + 20 + Math.random() * (h - r * 2 - 40);
    ok = sandStones.every((s) => Math.hypot(s.x - x, s.y - y) > s.r + r + 14);
    if (ok) break;
  }
  if (!ok) return;
  sandStones.push({
    x,
    y,
    r,
    tilt: (Math.random() - 0.5) * 0.5,
    tone: 0.85 + Math.random() * 0.25,
    moss: Math.random() > 0.4,
  });
  restoreSandBase();
  snapshotSand();
  drawSandStones();
  sfx(playStone);
}

function sandPointerPos(e) {
  const r = sandCanvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * sandCanvas.width,
    y: ((e.clientY - r.top) / r.height) * sandCanvas.height,
  };
}

function endSandPointer() {
  if (sandDragStone) sfx(playStone);
  sandDrawing = false;
  sandDragStone = null;
  sandLast = null;
  restoreSandBase();
  drawSandStones();
}

bindPanSafePointer(sandCanvas, {
  onDown(e) {
    const p = sandPointerPos(e);
    const stone = hitSandStone(p.x, p.y);
    if (stone) {
      sandDragStone = stone;
      sandDrawing = false;
      sandLast = null;
      return;
    }
    sandDragStone = null;
    sandDrawing = true;
    sandLast = p;
    restoreSandBase();
    drawSandStones();
  },
  onMove(e) {
    const p = sandPointerPos(e);
    if (sandDragStone) {
      sandDragStone.x = Math.max(sandDragStone.r, Math.min(sandCanvas.width - sandDragStone.r, p.x));
      sandDragStone.y = Math.max(sandDragStone.r, Math.min(sandCanvas.height - sandDragStone.r, p.y));
      restoreSandBase();
      drawSandStones();
      return;
    }
    if (!sandDrawing) return;
    restoreSandBase();
    rakeSandTo(p.x, p.y);
    snapshotSand();
    drawSandStones();
  },
  onUp: endSandPointer,
  onCancel: endSandPointer,
});
document.getElementById("sandClear").addEventListener("click", () => fillSand(true, true));
document.getElementById("sandWave").addEventListener("click", patternWaves);
document.getElementById("sandSpiral").addEventListener("click", patternSpiral);
document.getElementById("sandCircle").addEventListener("click", patternCircles);
document.getElementById("sandStone").addEventListener("click", addSandStone);

/* —— Pond —— */
const pondCanvas = document.getElementById("pondCanvas");
const pondCtx = pondCanvas.getContext("2d");
const pondHint = document.getElementById("pondHint");
const ripples = [];
const pondDrops = [];
const pondSparkles = [];
const pondFloats = [];
let pondRaf = 0;
let pondDragging = false;
let pondLastSplash = 0;
let pondRainUntil = 0;
let pondThemeIdx = 0;
let pondTime = 0;
let pondLastTap = 0;
let pondTapPos = null;

const POND_THEMES = [
  {
    name: "深潭",
    top: "#163848",
    mid: "#0f2834",
    bottom: "#081820",
    glow: "rgba(90, 180, 210, 0.12)",
    hueBias: 190,
  },
  {
    name: "翡翠",
    top: "#144038",
    mid: "#0d2c28",
    bottom: "#071a18",
    glow: "rgba(80, 200, 160, 0.12)",
    hueBias: 160,
  },
  {
    name: "暮紫",
    top: "#2a2448",
    mid: "#1a1634",
    bottom: "#0e0c20",
    glow: "rgba(180, 120, 220, 0.14)",
    hueBias: 280,
  },
  {
    name: "晚霞",
    top: "#3a2840",
    mid: "#2a1830",
    bottom: "#140c18",
    glow: "rgba(240, 140, 120, 0.12)",
    hueBias: 20,
  },
  {
    name: "墨蓝",
    top: "#102848",
    mid: "#0a1c34",
    bottom: "#050e1c",
    glow: "rgba(100, 150, 255, 0.14)",
    hueBias: 220,
  },
  {
    name: "青瓷",
    top: "#1c3c44",
    mid: "#123038",
    bottom: "#0a1c22",
    glow: "rgba(120, 210, 200, 0.13)",
    hueBias: 175,
  },
];

function hsl(h, s, l, a = 1) {
  return `hsla(${((h % 360) + 360) % 360}, ${s}%, ${l}%, ${a})`;
}

function randomPondHue() {
  const bias = POND_THEMES[pondThemeIdx].hueBias;
  // 多数完全随机，少数贴近当前水色，保证每次点都有惊喜
  if (Math.random() < 0.28) return bias + (Math.random() - 0.5) * 40;
  const vivid = [12, 32, 48, 165, 190, 210, 265, 295, 320, 350];
  if (Math.random() < 0.45) return vivid[Math.floor(Math.random() * vivid.length)] + (Math.random() - 0.5) * 18;
  return Math.random() * 360;
}

function pondPointerPos(e) {
  const r = pondCanvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * pondCanvas.width,
    y: ((e.clientY - r.top) / r.height) * pondCanvas.height,
  };
}

function resizePond() {
  const stage = pondCanvas.parentElement;
  const pad = 22;
  const rect = stage.getBoundingClientRect();
  pondCanvas.width = Math.max(120, Math.floor(rect.width - pad));
  pondCanvas.height = Math.min(420, Math.max(280, Math.floor(window.innerHeight * 0.42)));
  if (!pondFloats.length) seedPondFloats();
}

function seedPondFloats() {
  pondFloats.length = 0;
  const n = 4 + Math.floor(Math.random() * 3);
  for (let i = 0; i < n; i++) {
    pondFloats.push({
      x: 40 + Math.random() * Math.max(40, pondCanvas.width - 80),
      y: 40 + Math.random() * Math.max(40, pondCanvas.height - 80),
      r: 6 + Math.random() * 9,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.5,
      hue: randomPondHue(),
      kind: Math.random() > 0.4 ? "orb" : "lily",
      hitAt: 0,
      fx: 0,
      fy: 0,
    });
  }
}

function floatWorldPos(f) {
  return {
    x: f.x + Math.sin(f.phase) * 10,
    y: f.y + Math.cos(f.phase * 0.8) * 6,
  };
}

function hitPondFloat(x, y) {
  for (let i = pondFloats.length - 1; i >= 0; i--) {
    const f = pondFloats[i];
    const p = floatWorldPos(f);
    if (Math.hypot(p.x - x, p.y - y) <= f.r * 2.2) return f;
  }
  return null;
}

function burstPondFloat(f) {
  const p = floatWorldPos(f);
  spawnPondSplash(p.x, p.y, 1.6, false);
  // 再散一圈异色小涟漪
  for (let i = 0; i < 3; i++) {
    const ang = (Math.PI * 2 * i) / 3 + Math.random();
    spawnPondSplash(p.x + Math.cos(ang) * 18, p.y + Math.sin(ang) * 14, 0.7, true);
  }
  f.x = 40 + Math.random() * Math.max(40, pondCanvas.width - 80);
  f.y = 40 + Math.random() * Math.max(40, pondCanvas.height - 80);
  f.hue = randomPondHue();
  f.kind = Math.random() > 0.4 ? "orb" : "lily";
  f.r = 6 + Math.random() * 9;
  f.hitAt = performance.now();
  if (pondHint) pondHint.textContent = "浮物散开了 · 再点水面或拖动";
}

function spawnPondSplash(x, y, power = 1, silent = false) {
  const hue = randomPondHue();
  const rainbow = Math.random() < 0.18;
  const rings = 3 + Math.floor(Math.random() * 3);
  for (let i = 0; i < rings; i++) {
    ripples.push({
      x,
      y,
      r: 2 + i * 7,
      a: (0.72 + Math.random() * 0.25) * power,
      speed: (1.5 + Math.random() * 1.2 + i * 0.18) * power,
      decay: 0.968 + Math.random() * 0.012,
      hue: rainbow ? hue + i * 28 : hue + (Math.random() - 0.5) * 12,
      sat: 72 + Math.random() * 28,
      light: 62 + Math.random() * 20,
      width: 1.8 + Math.random() * 2.4,
      squash: 0.82 + Math.random() * 0.2,
      glow: 0.55 + Math.random() * 0.35,
    });
  }

  const drops = 5 + Math.floor(Math.random() * 7 * power);
  for (let i = 0; i < drops; i++) {
    const ang = Math.random() * Math.PI * 2;
    const sp = (1.2 + Math.random() * 3.2) * power;
    pondDrops.push({
      x,
      y,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp - 2.5 * power,
      life: 1,
      hue: rainbow ? hue + i * 20 : hue,
      size: 1.4 + Math.random() * 2.6,
    });
  }

  for (let i = 0; i < 4 + Math.floor(Math.random() * 5); i++) {
    pondSparkles.push({
      x: x + (Math.random() - 0.5) * 22,
      y: y + (Math.random() - 0.5) * 22,
      r: 1.2 + Math.random() * 2.8,
      a: 0.85 + Math.random() * 0.15,
      hue: rainbow ? hue + i * 24 : hue,
      drift: (Math.random() - 0.5) * 0.5,
    });
  }

  if (!silent) sfx(playSplash, 0.75 + Math.random() * 0.45);
}

function drawPondWater() {
  const theme = POND_THEMES[pondThemeIdx];
  const w = pondCanvas.width;
  const h = pondCanvas.height;
  const g = pondCtx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, theme.top);
  g.addColorStop(0.55, theme.mid);
  g.addColorStop(1, theme.bottom);
  pondCtx.fillStyle = g;
  pondCtx.fillRect(0, 0, w, h);

  const sheen = pondCtx.createRadialGradient(
    w * (0.3 + 0.05 * Math.sin(pondTime * 0.0007)),
    h * 0.25,
    10,
    w * 0.45,
    h * 0.4,
    Math.max(w, h) * 0.7
  );
  sheen.addColorStop(0, theme.glow);
  sheen.addColorStop(1, "rgba(0,0,0,0)");
  pondCtx.fillStyle = sheen;
  pondCtx.fillRect(0, 0, w, h);

  pondCtx.save();
  pondCtx.globalAlpha = 0.045;
  for (let i = 0; i < 5; i++) {
    const yy = ((pondTime * 0.02 + i * 70) % (h + 40)) - 20;
    pondCtx.strokeStyle = hsl(theme.hueBias, 40, 80, 1);
    pondCtx.lineWidth = 1;
    pondCtx.beginPath();
    for (let x = 0; x <= w; x += 12) {
      const y = yy + Math.sin(x * 0.02 + pondTime * 0.002 + i) * 6;
      if (x === 0) pondCtx.moveTo(x, y);
      else pondCtx.lineTo(x, y);
    }
    pondCtx.stroke();
  }
  pondCtx.restore();
}

function drawPondFloats() {
  for (const f of pondFloats) {
    f.phase += 0.008 * f.speed;
    const p = floatWorldPos(f);
    f.fx = p.x;
    f.fy = p.y;
    if (f.kind === "lily") {
      pondCtx.fillStyle = hsl(f.hue, 42, 40, 0.62);
      pondCtx.beginPath();
      pondCtx.ellipse(p.x, p.y, f.r * 1.7, f.r * 1.05, f.phase * 0.2, 0, Math.PI * 2);
      pondCtx.fill();
      pondCtx.strokeStyle = hsl(f.hue, 50, 62, 0.35);
      pondCtx.lineWidth = 1.2;
      pondCtx.beginPath();
      pondCtx.moveTo(p.x, p.y);
      pondCtx.lineTo(p.x + f.r * 1.3, p.y);
      pondCtx.stroke();
      pondCtx.fillStyle = hsl(f.hue + 40, 55, 68, 0.35);
      pondCtx.beginPath();
      pondCtx.arc(p.x - f.r * 0.2, p.y - f.r * 0.15, f.r * 0.35, 0, Math.PI * 2);
      pondCtx.fill();
    } else {
      const orb = pondCtx.createRadialGradient(p.x - 2, p.y - 2, 0, p.x, p.y, f.r * 1.2);
      orb.addColorStop(0, hsl(f.hue, 80, 82, 0.85));
      orb.addColorStop(0.45, hsl(f.hue, 70, 58, 0.45));
      orb.addColorStop(1, hsl(f.hue, 60, 40, 0));
      pondCtx.fillStyle = orb;
      pondCtx.beginPath();
      pondCtx.arc(p.x, p.y, f.r * 2, 0, Math.PI * 2);
      pondCtx.fill();
    }
  }
}

function stopPond() {
  if (pondRaf) cancelAnimationFrame(pondRaf);
  pondRaf = 0;
  pondDragging = false;
}

function startPond() {
  resizePond();
  if (pondHint) pondHint.textContent = pondHintTheme();
  if (!pondRaf) pondRaf = requestAnimationFrame(drawPond);
}

function drawPond() {
  if (activeTool !== "pond" || document.hidden) {
    pondRaf = 0;
    return;
  }
  pondTime = performance.now();
  drawPondWater();
  drawPondFloats();

  if (pondTime < pondRainUntil && Math.random() < 0.48) {
    spawnPondSplash(
      20 + Math.random() * (pondCanvas.width - 40),
      20 + Math.random() * (pondCanvas.height - 40),
      0.5 + Math.random() * 0.55,
      true
    );
    if (Math.random() < 0.22) sfx(playSplash, 0.45 + Math.random() * 0.35);
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    const r = ripples[i];
    r.r += r.speed;
    r.a *= r.decay;
    if (r.a < 0.02 || r.r > Math.max(pondCanvas.width, pondCanvas.height) * 0.95) {
      ripples.splice(i, 1);
      continue;
    }

    // 涟漪碰到浮物 → 轻溅一下（带冷却）
    if (r.a > 0.28 && r.r > 12 && r.r < 90) {
      for (const f of pondFloats) {
        if (pondTime - f.hitAt < 700) continue;
        const dist = Math.hypot(f.fx - r.x, f.fy - r.y);
        if (Math.abs(dist - r.r) < 6) {
          f.hitAt = pondTime;
          spawnPondSplash(f.fx, f.fy, 0.45, true);
          f.phase += 0.6;
        }
      }
    }

    pondCtx.save();
    pondCtx.translate(r.x, r.y);
    pondCtx.scale(1, r.squash);

    pondCtx.shadowColor = hsl(r.hue, Math.min(100, r.sat + 15), r.light, Math.min(0.85, r.a * 0.9));
    pondCtx.shadowBlur = 10 + r.width * 2;

    pondCtx.beginPath();
    pondCtx.arc(0, 0, r.r, 0, Math.PI * 2);
    pondCtx.strokeStyle = hsl(r.hue, r.sat, r.light, r.a * r.glow);
    pondCtx.lineWidth = r.width + 5;
    pondCtx.stroke();

    pondCtx.shadowBlur = 0;
    pondCtx.beginPath();
    pondCtx.arc(0, 0, r.r, 0, Math.PI * 2);
    pondCtx.strokeStyle = hsl(r.hue, Math.min(100, r.sat + 15), Math.min(88, r.light + 12), r.a);
    pondCtx.lineWidth = r.width;
    pondCtx.stroke();

    pondCtx.beginPath();
    pondCtx.arc(0, 0, Math.max(1, r.r * 0.55), 0, Math.PI * 2);
    pondCtx.strokeStyle = hsl(r.hue + 25, r.sat, r.light + 8, r.a * 0.55);
    pondCtx.lineWidth = Math.max(1, r.width * 0.75);
    pondCtx.stroke();

    if (r.a > 0.2 && r.r < 48) {
      const core = pondCtx.createRadialGradient(0, 0, 0, 0, 0, r.r * 0.45);
      core.addColorStop(0, hsl(r.hue, 85, 78, r.a * 0.4));
      core.addColorStop(1, hsl(r.hue, 70, 55, 0));
      pondCtx.fillStyle = core;
      pondCtx.beginPath();
      pondCtx.arc(0, 0, r.r * 0.45, 0, Math.PI * 2);
      pondCtx.fill();
    }
    pondCtx.restore();
  }

  for (let i = pondDrops.length - 1; i >= 0; i--) {
    const d = pondDrops[i];
    d.x += d.vx;
    d.y += d.vy;
    d.vy += 0.18;
    d.vx *= 0.99;
    d.life -= 0.025;
    if (d.life <= 0) {
      pondDrops.splice(i, 1);
      continue;
    }
    pondCtx.fillStyle = hsl(d.hue, 70, 72, d.life * 0.85);
    pondCtx.beginPath();
    pondCtx.arc(d.x, d.y, d.size * d.life, 0, Math.PI * 2);
    pondCtx.fill();
  }

  for (let i = pondSparkles.length - 1; i >= 0; i--) {
    const s = pondSparkles[i];
    s.x += s.drift;
    s.y -= 0.35;
    s.a *= 0.94;
    if (s.a < 0.04) {
      pondSparkles.splice(i, 1);
      continue;
    }
    pondCtx.fillStyle = hsl(s.hue, 80, 85, s.a);
    pondCtx.beginPath();
    pondCtx.arc(s.x, s.y, s.r * s.a, 0, Math.PI * 2);
    pondCtx.fill();
  }

  // 边缘柔光压暗，更像池沿
  const vig = pondCtx.createRadialGradient(
    pondCanvas.width * 0.5,
    pondCanvas.height * 0.5,
    Math.min(pondCanvas.width, pondCanvas.height) * 0.35,
    pondCanvas.width * 0.5,
    pondCanvas.height * 0.5,
    Math.max(pondCanvas.width, pondCanvas.height) * 0.72
  );
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,0,0,0.28)");
  pondCtx.fillStyle = vig;
  pondCtx.fillRect(0, 0, pondCanvas.width, pondCanvas.height);

  pondRaf = requestAnimationFrame(drawPond);
}

function pondHintTheme() {
  return `水色：${POND_THEMES[pondThemeIdx].name} · 双击大浪 · 点浮物`;
}

function cyclePondTheme() {
  pondThemeIdx = (pondThemeIdx + 1) % POND_THEMES.length;
  seedPondFloats();
  if (pondHint) pondHint.textContent = pondHintTheme();
  sfx(playWhoosh, 0.6);
}

function startPondRain() {
  pondRainUntil = performance.now() + 3600;
  if (pondHint) pondHint.textContent = "雨点落下……";
  sfx(playSplash, 0.7);
  setTimeout(() => {
    if (pondHint && performance.now() >= pondRainUntil - 50) {
      pondHint.textContent = pondHintTheme();
    }
  }, 3700);
}

bindPanSafePointer(pondCanvas, {
  onDown(e) {
    pondDragging = true;
    const p = pondPointerPos(e);
    const now = performance.now();

    const float = hitPondFloat(p.x, p.y);
    if (float) {
      burstPondFloat(float);
      pondLastSplash = now;
      pondLastTap = 0;
      return;
    }

    const isDouble =
      pondLastTap &&
      now - pondLastTap < 320 &&
      pondTapPos &&
      Math.hypot(p.x - pondTapPos.x, p.y - pondTapPos.y) < 36;

    if (isDouble) {
      spawnPondSplash(p.x, p.y, 2.2);
      for (let i = 0; i < 5; i++) {
        ripples.push({
          x: p.x,
          y: p.y,
          r: 8 + i * 10,
          a: 0.8,
          speed: 2.2 + i * 0.25,
          decay: 0.97,
          hue: (i * 55 + now * 0.05) % 360,
          sat: 90,
          light: 70,
          width: 2.6,
          squash: 0.88,
          glow: 0.75,
        });
      }
      if (pondHint) pondHint.textContent = "大浪散开了";
      pondLastTap = 0;
    } else {
      spawnPondSplash(p.x, p.y, 1);
      pondLastTap = now;
      pondTapPos = p;
    }
    pondLastSplash = now;
  },
  onMove(e) {
    if (!pondDragging) return;
    const now = performance.now();
    if (now - pondLastSplash < 50) return;
    pondLastSplash = now;
    const p = pondPointerPos(e);
    spawnPondSplash(p.x, p.y, 0.55 + Math.random() * 0.4, Math.random() > 0.3);
  },
  onUp() {
    pondDragging = false;
  },
  onCancel() {
    pondDragging = false;
  },
});
document.getElementById("pondClear").addEventListener("click", () => {
  ripples.length = 0;
  pondDrops.length = 0;
  pondSparkles.length = 0;
  pondRainUntil = 0;
  seedPondFloats();
  if (pondHint) pondHint.textContent = `${pondHintTheme()} · 已平静`;
  sfx(playWhoosh, 0.5);
});
document.getElementById("pondTheme").addEventListener("click", cyclePondTheme);
document.getElementById("pondRain").addEventListener("click", startPondRain);

/* —— Glass —— */
const glassBoard = document.getElementById("glassBoard");
const GLASS_TONES = [
  { hue: 198, sat: 62, lit: 68 },
  { hue: 210, sat: 58, lit: 72 },
  { hue: 186, sat: 54, lit: 64 },
  { hue: 224, sat: 48, lit: 70 },
  { hue: 172, sat: 46, lit: 62 },
  { hue: 236, sat: 42, lit: 66 },
];

function glassCrackPaths(cx, cy) {
  const paths = [];
  const spokes = 8 + ((Math.random() * 5) | 0);
  for (let i = 0; i < spokes; i++) {
    const ang = (Math.PI * 2 * i) / spokes + (Math.random() - 0.5) * 0.5;
    const len = 30 + Math.random() * 52;
    const x2 = cx + Math.cos(ang) * len;
    const y2 = cy + Math.sin(ang) * len;
    const midBend = 0.4 + Math.random() * 0.3;
    const mx = cx + Math.cos(ang + (Math.random() - 0.5) * 0.25) * len * midBend;
    const my = cy + Math.sin(ang + (Math.random() - 0.5) * 0.25) * len * midBend;
    paths.push(`M${cx.toFixed(1)} ${cy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
    if (Math.random() > 0.28) {
      const mid = 0.3 + Math.random() * 0.45;
      const bx = cx + Math.cos(ang) * len * mid;
      const by = cy + Math.sin(ang) * len * mid;
      const bang = ang + (Math.random() > 0.5 ? 1 : -1) * (0.55 + Math.random() * 0.85);
      const blen = 12 + Math.random() * 26;
      paths.push(
        `M${bx.toFixed(1)} ${by.toFixed(1)} L${(bx + Math.cos(bang) * blen).toFixed(1)} ${(by + Math.sin(bang) * blen).toFixed(1)}`
      );
    }
  }
  for (let i = 0; i < 4; i++) {
    const a0 = Math.random() * Math.PI * 2;
    const a1 = a0 + 0.7 + Math.random() * 1.4;
    const r = 7 + Math.random() * 16;
    const x0 = cx + Math.cos(a0) * r;
    const y0 = cy + Math.sin(a0) * r;
    const x1 = cx + Math.cos(a1) * r * (0.65 + Math.random() * 0.55);
    const y1 = cy + Math.sin(a1) * r * (0.65 + Math.random() * 0.55);
    paths.push(`M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}`);
  }
  return paths;
}

function glassCrackSvg(cx, cy) {
  const paths = glassCrackPaths(cx, cy);
  const dark = paths.map((d) => `<path class="crack-core" d="${d}" />`).join("");
  const lit = paths.map((d) => `<path class="crack-edge" d="${d}" />`).join("");
  return `<svg class="glass-cracks" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${dark}${lit}</svg>`;
}

function spawnGlassShards(pane, clientX, clientY, power = 1) {
  const rect = pane.getBoundingClientRect();
  const boardRect = glassBoard.getBoundingClientRect();
  const ox = (clientX ?? rect.left + rect.width / 2) - boardRect.left;
  const oy = (clientY ?? rect.top + rect.height / 2) - boardRect.top;
  const count = Math.round((12 + Math.random() * 8) * power);
  const hue = pane.style.getPropertyValue("--gh") || "205";

  for (let i = 0; i < count; i++) {
    const shard = document.createElement("span");
    shard.className = "glass-shard" + (Math.random() > 0.72 ? " is-bright" : "");
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
    const dist = (48 + Math.random() * 130) * power;
    const w = 7 + Math.random() * 16;
    const h = 12 + Math.random() * 26;
    shard.style.left = `${ox}px`;
    shard.style.top = `${oy}px`;
    shard.style.setProperty("--sw", `${w.toFixed(1)}px`);
    shard.style.setProperty("--sh", `${h.toFixed(1)}px`);
    shard.style.setProperty("--sx", `${(Math.cos(ang) * dist).toFixed(1)}px`);
    shard.style.setProperty("--sy", `${(Math.sin(ang) * dist + 28 + Math.random() * 55).toFixed(1)}px`);
    shard.style.setProperty("--srot", `${(Math.random() * 640 - 320).toFixed(0)}deg`);
    shard.style.setProperty("--sskew", `${(Math.random() * 56 - 28).toFixed(1)}deg`);
    shard.style.setProperty("--gh", hue);
    shard.style.setProperty("--sdur", `${(0.6 + Math.random() * 0.55).toFixed(2)}s`);
    shard.style.clipPath = [
      `polygon(50% 0%, 100% ${20 + Math.random() * 30}%, ${60 + Math.random() * 40}% 100%, 0% ${40 + Math.random() * 40}%)`,
      `polygon(20% 0%, 100% 30%, 70% 100%, 0% 60%)`,
      `polygon(40% 0%, 100% 0%, 80% 100%, 0% 70%)`,
      `polygon(10% 10%, 90% 0%, 100% 80%, 30% 100%, 0% 50%)`,
    ][i % 4];
    glassBoard.appendChild(shard);
    setTimeout(() => shard.remove(), 1200);
  }

  for (let i = 0; i < Math.round(10 * power); i++) {
    const spark = document.createElement("span");
    spark.className = "glass-spark";
    const ang = Math.random() * Math.PI * 2;
    const dist = (22 + Math.random() * 70) * power;
    spark.style.left = `${ox}px`;
    spark.style.top = `${oy}px`;
    spark.style.setProperty("--sx", `${(Math.cos(ang) * dist).toFixed(1)}px`);
    spark.style.setProperty("--sy", `${(Math.sin(ang) * dist).toFixed(1)}px`);
    glassBoard.appendChild(spark);
    setTimeout(() => spark.remove(), 750);
  }
}

function nudgeGlassNeighbors(pane) {
  const panes = [...glassBoard.querySelectorAll(".glass-pane")];
  const idx = panes.indexOf(pane);
  if (idx < 0) return;
  const cols = window.matchMedia("(min-width: 700px)").matches ? 4 : 3;
  for (const j of [idx - 1, idx + 1, idx - cols, idx + cols]) {
    const n = panes[j];
    if (!n || n.dataset.state === "smashed") continue;
    if (Math.abs((j % cols) - (idx % cols)) > 1) continue;
    n.classList.add("is-nudge");
    setTimeout(() => n.classList.remove("is-nudge"), 320);
  }
}

function crackGlassPane(pane, clientX, clientY, opts = {}) {
  if (pane.dataset.state !== "intact") return;
  const rect = pane.getBoundingClientRect();
  const cx = (((clientX ?? rect.left + rect.width / 2) - rect.left) / rect.width) * 100;
  const cy = (((clientY ?? rect.top + rect.height / 2) - rect.top) / rect.height) * 100;
  pane.dataset.state = "cracked";
  pane.classList.add("is-cracked", "is-hit");
  pane.insertAdjacentHTML("beforeend", glassCrackSvg(cx, cy));

  const flash = document.createElement("span");
  flash.className = "glass-flash";
  flash.style.left = `${cx}%`;
  flash.style.top = `${cy}%`;
  pane.appendChild(flash);
  setTimeout(() => flash.remove(), 420);
  setTimeout(() => pane.classList.remove("is-hit"), 280);
  if (!opts.silent) sfx(playCrack, 0.9 + Math.random() * 0.25, false);
}

function smashGlassPane(pane, clientX, clientY, opts = {}) {
  if (pane.dataset.state === "smashed") return;
  pane.dataset.state = "smashed";
  pane.classList.add("is-smashing");
  spawnGlassShards(pane, clientX, clientY, opts.power || 1);
  nudgeGlassNeighbors(pane);
  if (!opts.quietBoard) {
    glassBoard.classList.add("is-rattling");
    setTimeout(() => glassBoard.classList.remove("is-rattling"), 320);
  }
  if (!opts.silent) {
    sfx(playCrack, 0.85 + Math.random() * 0.35, true);
    sfx(playThud, 0.9 + Math.random() * 0.2);
  }
  setTimeout(() => {
    pane.classList.remove("is-smashing", "is-cracked", "is-hit", "is-nudge");
    pane.classList.add("is-smashed");
    pane.querySelectorAll(".glass-cracks, .glass-flash, .glass-sheen").forEach((el) => el.remove());
    if (!pane.querySelector(".glass-rim")) {
      pane.insertAdjacentHTML(
        "beforeend",
        `<svg class="glass-rim" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M4 8 L18 3 L40 10 L62 2 L88 9 L96 28 L90 52 L97 78 L72 96 L38 90 L12 97 L3 70 L8 42 Z" />
          <path d="M22 30 L28 48 M70 22 L78 40 M48 58 L55 78" />
        </svg>`
      );
    }
  }, 180);
}

function smashAllGlass() {
  const panes = [...glassBoard.querySelectorAll(".glass-pane")].filter((p) => p.dataset.state !== "smashed");
  if (!panes.length) {
    buildGlass();
    return;
  }
  glassBoard.classList.add("is-rattling");
  setTimeout(() => glassBoard.classList.remove("is-rattling"), 420);
  panes.forEach((pane, i) => {
    setTimeout(() => {
      if (pane.dataset.state === "intact") {
        const rect = pane.getBoundingClientRect();
        crackGlassPane(
          pane,
          rect.left + rect.width * (0.3 + Math.random() * 0.4),
          rect.top + rect.height * (0.3 + Math.random() * 0.4),
          { silent: true }
        );
      }
      setTimeout(() => {
        const rect = pane.getBoundingClientRect();
        smashGlassPane(pane, rect.left + rect.width / 2, rect.top + rect.height / 2, {
          silent: i % 2 !== 0,
          quietBoard: true,
          power: 0.9,
        });
      }, 90 + Math.random() * 40);
    }, i * 75);
  });
  sfx(playThud, 0.85 + Math.random() * 0.2);
  sfx(playCrack, 0.8 + Math.random() * 0.35, true);
}

function buildGlass() {
  glassBoard.innerHTML = "";
  glassBoard.classList.remove("is-rattling");
  const n = window.matchMedia("(min-width: 700px)").matches ? 12 : 9;
  for (let i = 0; i < n; i++) {
    const pane = document.createElement("button");
    pane.type = "button";
    const tone = GLASS_TONES[(Math.random() * GLASS_TONES.length) | 0];
    pane.className = `glass-pane tone-${(i % 3) + 1}`;
    pane.dataset.state = "intact";
    pane.style.setProperty("--gh", String(tone.hue));
    pane.style.setProperty("--gs", String(tone.sat));
    pane.style.setProperty("--gl", String(tone.lit));
    pane.style.setProperty("--sheen-delay", `${(-Math.random() * 6).toFixed(2)}s`);
    pane.style.setProperty("--tilt", `${(Math.random() * 1.6 - 0.8).toFixed(2)}deg`);
    pane.setAttribute("aria-label", "玻璃块");

    const sheen = document.createElement("span");
    sheen.className = "glass-sheen";
    sheen.setAttribute("aria-hidden", "true");
    pane.appendChild(sheen);

    pane.addEventListener("click", (e) => {
      const state = pane.dataset.state;
      const x = e.detail ? e.clientX : undefined;
      const y = e.detail ? e.clientY : undefined;
      if (state === "intact") crackGlassPane(pane, x, y);
      else if (state === "cracked") smashGlassPane(pane, x, y);
    });
    glassBoard.appendChild(pane);
  }
}
document.getElementById("glassReset").addEventListener("click", buildGlass);
document.getElementById("glassSmashAll").addEventListener("click", smashAllGlass);

/* —— Balloons —— */
const balloonSky = document.getElementById("balloonSky");
const BALLOON_COLORS = ["#c9a66b", "#6f9e9a", "#d4847a", "#8fa3c4", "#c4a0b4"];

function spawnBalloons(n) {
  for (let i = 0; i < n; i++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "balloon";
    b.style.left = `${8 + Math.random() * 78}%`;
    b.style.bottom = `${6 + Math.random() * 50}%`;
    b.style.setProperty("--c", BALLOON_COLORS[i % BALLOON_COLORS.length]);
    b.style.setProperty("--drift", `${4 + Math.random() * 3}s`);
    b.setAttribute("aria-label", "放飞气球");
    b.addEventListener("click", () => {
      b.classList.add("is-away");
      sfx(playBalloon, 0.9 + Math.random() * 0.35);
      setTimeout(() => b.remove(), 900);
    });
    balloonSky.appendChild(b);
  }
}
document.getElementById("balloonAdd").addEventListener("click", () => spawnBalloons(5));

/* —— Scribble —— */
const scribbleCanvas = document.getElementById("scribbleCanvas");
const scribbleCtx = scribbleCanvas.getContext("2d");
const scribbleWrap = document.getElementById("scribbleWrap");
const scribbleFx = document.getElementById("scribbleFx");
const scribbleMeta = document.getElementById("scribbleMeta");
const SCRIBBLE_RAINBOW = ["#c9a66b", "#6f9e9a", "#7a9fc4", "#d4847a", "#e0a45a", "#e6eef8"];
let scribbling = false;
let lastPt = null;
let scribbleRainbow = false;
let scribbleHueIdx = 0;
let scribbleLastSfx = 0;
let scribbleStrokeLen = 0;

function resizeScribble(clear) {
  const host = scribbleWrap || scribbleCanvas.parentElement;
  const rect = host.getBoundingClientRect();
  const w = Math.floor(rect.width);
  const h = Math.min(420, Math.max(280, Math.floor(window.innerHeight * 0.42)));
  if (scribbleCanvas.width !== w || scribbleCanvas.height !== h) {
    scribbleCanvas.width = w;
    scribbleCanvas.height = h;
    if (clear !== false) {
      scribbleCtx.fillStyle = "#121820";
      scribbleCtx.fillRect(0, 0, w, h);
    }
  }
}

function scribbleStrokeColor() {
  if (!scribbleRainbow) return scribbleColor;
  scribbleHueIdx = (scribbleHueIdx + 1) % SCRIBBLE_RAINBOW.length;
  return SCRIBBLE_RAINBOW[scribbleHueIdx];
}

function spawnScribbleSpark(x, y, color) {
  if (!scribbleFx || window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
  const el = document.createElement("span");
  const ang = Math.random() * Math.PI * 2;
  const dist = 10 + Math.random() * 28;
  el.className = "scribble-spark";
  el.style.setProperty("--x", `${x}px`);
  el.style.setProperty("--y", `${y}px`);
  el.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
  el.style.setProperty("--dy", `${Math.sin(ang) * dist}px`);
  el.style.setProperty("--c", color);
  scribbleFx.appendChild(el);
  setTimeout(() => el.remove(), 560);
}

function drawScribble(x, y) {
  if (!lastPt) {
    lastPt = { x, y };
    return;
  }
  const dx = x - lastPt.x;
  const dy = y - lastPt.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.5) return;

  const speed = Math.min(40, dist);
  const width = Math.max(2.2, Math.min(14, 13 - speed * 0.28));
  const color = scribbleStrokeColor();

  scribbleCtx.save();
  scribbleCtx.strokeStyle = color;
  scribbleCtx.lineWidth = width;
  scribbleCtx.lineCap = "round";
  scribbleCtx.lineJoin = "round";
  scribbleCtx.globalAlpha = 0.88;
  scribbleCtx.shadowColor = color;
  scribbleCtx.shadowBlur = 6 + width * 0.35;
  scribbleCtx.beginPath();
  scribbleCtx.moveTo(lastPt.x, lastPt.y);
  scribbleCtx.lineTo(x, y);
  scribbleCtx.stroke();
  scribbleCtx.restore();

  scribbleStrokeLen += dist;
  if (scribbleStrokeLen > 42) {
    scribbleStrokeLen = 0;
    spawnScribbleSpark(x, y, color);
  }

  const now = performance.now();
  if (now - scribbleLastSfx > 90) {
    scribbleLastSfx = now;
    sfx(playScribble, 0.85 + Math.random() * 0.4);
  }

  lastPt = { x, y };
}

function endScribbleStroke() {
  scribbling = false;
  lastPt = null;
}
bindPanSafePointer(scribbleCanvas, {
  onDown(e) {
    scribbling = true;
    scribbleStrokeLen = 0;
    const r = scribbleCanvas.getBoundingClientRect();
    lastPt = { x: e.clientX - r.left, y: e.clientY - r.top };
    sfx(playClick, 1.1);
    if (navigator.vibrate) navigator.vibrate(4);
  },
  onMove(e) {
    if (!scribbling) return;
    const r = scribbleCanvas.getBoundingClientRect();
    drawScribble(e.clientX - r.left, e.clientY - r.top);
  },
  onUp: endScribbleStroke,
  onCancel: endScribbleStroke,
});
document.getElementById("scribbleColors").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-color]");
  if (!btn) return;
  const c = btn.dataset.color;
  scribbleRainbow = c === "rainbow";
  scribbleColor = scribbleRainbow ? "#c9a66b" : c;
  document.querySelectorAll("#scribbleColors .color-dot").forEach((dot) => {
    dot.classList.toggle("is-active", dot === btn);
  });
  if (scribbleMeta) scribbleMeta.textContent = scribbleRainbow ? "彩虹笔 · 乱涂更乱" : "画快点线会细，慢一点会粗";
  sfx(playClick, 0.9);
});
document.getElementById("scribbleClear").addEventListener("click", () => {
  scribbleWrap?.classList.add("is-clearing");
  const w = scribbleCanvas.width;
  const h = scribbleCanvas.height;
  for (let i = 0; i < 10; i++) {
    spawnScribbleSpark(Math.random() * w, Math.random() * h, SCRIBBLE_RAINBOW[i % SCRIBBLE_RAINBOW.length]);
  }
  setTimeout(() => {
    scribbleCtx.fillStyle = "#121820";
    scribbleCtx.fillRect(0, 0, w, h);
    scribbleWrap?.classList.remove("is-clearing");
  }, 180);
  sfx(playWhoosh, 0.7);
  if (navigator.vibrate) navigator.vibrate([8, 30, 8]);
  if (scribbleMeta) scribbleMeta.textContent = "擦干净了，再涂一遍";
});

/* —— Squeeze —— */
const stressBall = document.getElementById("stressBall");
const squeezeMeta = document.getElementById("squeezeMeta");
const squeezeFx = document.getElementById("squeezeFx");
const squeezeComboEl = document.getElementById("squeezeCombo");
const squeezeSkins = document.getElementById("squeezeSkins");
const SQUEEZE_KEY = "pianke-squeeze-total";
const SQUEEZE_LINES = [
  "松一口气。",
  "捏完了，肩膀也松了。",
  "回弹得挺乖。",
  "再捏一下也行。",
  "手心暖暖的。",
  "捏扁它，心里就轻一点。",
];
const SQUEEZE_HARD = ["捏爆了……差点。", "这一下够狠。", "球：我还好……你呢？", "满压力释放。"];
let squeezeTotal = Number(localStorage.getItem(SQUEEZE_KEY) || 0) || 0;
let squeezeHolding = false;
let squeezeIntensity = 0;
let squeezePointerId = null;
let squeezeRaf = 0;
let squeezeStart = 0;
let squeezeOx = 0.5;
let squeezeOy = 0.5;
let squeezeCombo = 0;
let squeezeComboTimer = 0;
let squeezeLastRelease = 0;
let squeezePuffAcc = 0;
let squeezeLastSfx = 0;

function squeezeHint(hard) {
  const pool = hard ? SQUEEZE_HARD : SQUEEZE_LINES;
  return pool[Math.floor(Math.random() * pool.length)];
}

function updateSqueezeMeta(extra) {
  const base = `已捏 ${squeezeTotal} 下`;
  squeezeMeta.textContent = extra ? `${base} · ${extra}` : `${base} · 按住捏紧，松手回弹`;
}

function flashSqueezeCombo() {
  if (!squeezeComboEl) return;
  if (squeezeCombo < 3) {
    squeezeComboEl.hidden = true;
    return;
  }
  squeezeComboEl.hidden = false;
  squeezeComboEl.textContent =
    squeezeCombo >= 15 ? `狂捏 ×${squeezeCombo}！` : squeezeCombo >= 8 ? `爽捏 ×${squeezeCombo}` : `连捏 ×${squeezeCombo}`;
  squeezeComboEl.classList.toggle("is-hot", squeezeCombo >= 8);
  clearTimeout(squeezeComboTimer);
  squeezeComboTimer = setTimeout(() => {
    squeezeCombo = 0;
    squeezeComboEl.hidden = true;
    squeezeComboEl.classList.remove("is-hot");
  }, 1100);
}

function spawnSqueezeFx(hard) {
  if (!squeezeFx) return;
  const rect = stressBall.getBoundingClientRect();
  const stage = squeezeFx.getBoundingClientRect();
  const cx = ((rect.left + rect.width / 2 - stage.left) / stage.width) * 100;
  const cy = ((rect.top + rect.height / 2 - stage.top) / stage.height) * 100;
  const n = hard ? 10 : 5;
  for (let i = 0; i < n; i++) {
    const el = document.createElement("span");
    const ang = Math.random() * Math.PI * 2;
    const dist = 28 + Math.random() * (hard ? 70 : 45);
    el.className = hard && i % 2 ? "squeeze-spark" : "squeeze-puff";
    el.style.setProperty("--x", `${cx + (Math.random() - 0.5) * 18}%`);
    el.style.setProperty("--y", `${cy + (Math.random() - 0.5) * 18}%`);
    el.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(ang) * dist - 12}px`);
    el.style.setProperty("--sz", `${8 + Math.random() * 14}px`);
    if (el.className === "squeeze-spark") {
      const hues = ["#f0c66a", "#e07a4a", "#fff", "#c9a66b"];
      el.style.setProperty("--c", hues[i % hues.length]);
    }
    squeezeFx.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }
}

function applySqueezeTransform() {
  const i = squeezeIntensity;
  const squash = 0.22 + i * 0.28;
  const pullX = (squeezeOx - 0.5) * 0.12 * i;
  const pullY = (squeezeOy - 0.5) * 0.1 * i;
  const sx = 1 + squash + Math.abs(pullX);
  const sy = 1 - squash + Math.abs(pullY) * 0.4;
  const skew = pullX * 18;
  stressBall.style.transform = `scale(${sx.toFixed(3)}, ${sy.toFixed(3)}) skewX(${skew.toFixed(2)}deg) translate(${(
    pullX * 12
  ).toFixed(1)}px, ${(pullY * 10).toFixed(1)}px)`;
  stressBall.classList.toggle("is-max", i > 0.85);
  stressBall.style.setProperty("--sx", sx.toFixed(3));
  stressBall.style.setProperty("--sy", sy.toFixed(3));
}

function squeezeTick(now) {
  if (!squeezeHolding) return;
  const held = (now - squeezeStart) / 1000;
  const target = Math.min(1, held / 0.85);
  squeezeIntensity += (target - squeezeIntensity) * 0.18;
  applySqueezeTransform();

  squeezePuffAcc += squeezeIntensity * 0.035;
  if (squeezePuffAcc > 1) {
    squeezePuffAcc = 0;
    spawnSqueezeFx(false);
    if (navigator.vibrate && squeezeIntensity > 0.55) navigator.vibrate(8);
  }

  if (held > 0.4 && now - squeezeLastSfx > 380) {
    squeezeLastSfx = now;
    sfx(playSquish, 0.4 + squeezeIntensity * 0.5);
  }

  squeezeMeta.textContent =
    squeezeIntensity > 0.85
      ? "快捏扁了……再松手！"
      : squeezeIntensity > 0.45
        ? "捏紧……继续按"
        : "捏紧……";

  squeezeRaf = requestAnimationFrame(squeezeTick);
}

function endSqueeze(playSound = true) {
  if (!squeezeHolding) return;
  squeezeHolding = false;
  cancelAnimationFrame(squeezeRaf);
  const hard = squeezeIntensity > 0.75;
  const intensity = squeezeIntensity;
  stressBall.classList.remove("is-squeezed", "is-max");
  stressBall.style.transform = "";

  squeezeTotal += 1;
  localStorage.setItem(SQUEEZE_KEY, String(squeezeTotal));

  const now = performance.now();
  if (now - squeezeLastRelease < 700) squeezeCombo += 1;
  else squeezeCombo = 1;
  squeezeLastRelease = now;
  flashSqueezeCombo();

  stressBall.classList.remove("is-bounce");
  void stressBall.offsetWidth;
  stressBall.classList.add("is-bounce");
  setTimeout(() => stressBall.classList.remove("is-bounce"), 560);

  spawnSqueezeFx(hard || intensity > 0.4);
  updateSqueezeMeta(squeezeHint(hard));

  if (playSound) {
    sfx(playBounce, hard ? 0.85 : 1.05 + intensity * 0.2);
    if (hard) sfx(playPop, 0.75);
  }
  if (navigator.vibrate) navigator.vibrate(hard ? [12, 30, 18] : 10);

  squeezeIntensity = 0;
  squeezePointerId = null;
}

stressBall.addEventListener("pointerdown", (e) => {
  if (e.button != null && e.button !== 0) return;
  e.preventDefault();
  squeezeHolding = true;
  squeezePointerId = e.pointerId;
  squeezeStart = performance.now();
  squeezeIntensity = 0.12;
  squeezePuffAcc = 0;
  const rect = stressBall.getBoundingClientRect();
  squeezeOx = (e.clientX - rect.left) / rect.width;
  squeezeOy = (e.clientY - rect.top) / rect.height;
  stressBall.classList.remove("is-bounce");
  stressBall.classList.add("is-squeezed");
  stressBall.setPointerCapture?.(e.pointerId);
  applySqueezeTransform();
  sfx(playSquish, 0.4);
  if (navigator.vibrate) navigator.vibrate(6);
  cancelAnimationFrame(squeezeRaf);
  squeezeRaf = requestAnimationFrame(squeezeTick);
});

stressBall.addEventListener("pointermove", (e) => {
  if (!squeezeHolding || e.pointerId !== squeezePointerId) return;
  const rect = stressBall.getBoundingClientRect();
  squeezeOx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  squeezeOy = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
});

stressBall.addEventListener("pointerup", (e) => {
  if (e.pointerId !== squeezePointerId) return;
  endSqueeze(true);
});

stressBall.addEventListener("pointercancel", (e) => {
  if (squeezePointerId != null && e.pointerId !== squeezePointerId) return;
  endSqueeze(false);
});

stressBall.addEventListener("lostpointercapture", () => {
  if (squeezeHolding) endSqueeze(true);
});

squeezeSkins?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-skin]");
  if (!btn) return;
  const skin = btn.dataset.skin;
  stressBall.dataset.skin = skin;
  squeezeSkins.querySelectorAll(".squeeze-skin").forEach((b) => {
    b.classList.toggle("is-active", b === btn);
  });
  sfx(playClick, 0.8);
  updateSqueezeMeta("换皮了");
});

updateSqueezeMeta();

/* —— Punch —— */
const punchArena = document.getElementById("punchArena");
const punchStat = document.getElementById("punchStat");
const punchFx = document.getElementById("punchFx");
const punchComboEl = document.getElementById("punchCombo");
let punchCombo = 0;
let punchComboTimer = 0;
let punchLastHit = 0;
let punchAlive = 0;

function updatePunchStat(extra) {
  punchStat.textContent = extra ? `已砸 ${punchTotal} · ${extra}` : `已砸 ${punchTotal}`;
}

function flashPunchCombo() {
  if (!punchComboEl) return;
  if (punchCombo < 3) {
    punchComboEl.hidden = true;
    return;
  }
  punchComboEl.hidden = false;
  punchComboEl.textContent =
    punchCombo >= 12 ? `狂砸 ×${punchCombo}！` : punchCombo >= 6 ? `连砸 ×${punchCombo}` : `连击 ×${punchCombo}`;
  punchComboEl.classList.toggle("is-hot", punchCombo >= 6);
  clearTimeout(punchComboTimer);
  punchComboTimer = setTimeout(() => {
    punchCombo = 0;
    punchComboEl.hidden = true;
    punchComboEl.classList.remove("is-hot");
  }, 1000);
}

function spawnPunchFx(x, y, hue) {
  if (!punchFx || window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
  const ring = document.createElement("span");
  ring.className = "punch-ring";
  ring.style.setProperty("--x", `${x}px`);
  ring.style.setProperty("--y", `${y}px`);
  ring.style.setProperty("--hue", String(hue));
  punchFx.appendChild(ring);
  setTimeout(() => ring.remove(), 420);
  for (let i = 0; i < 7; i++) {
    const shard = document.createElement("span");
    const ang = (Math.PI * 2 * i) / 7 + Math.random() * 0.4;
    const dist = 28 + Math.random() * 55;
    shard.className = "punch-shard";
    shard.style.setProperty("--x", `${x}px`);
    shard.style.setProperty("--y", `${y}px`);
    shard.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
    shard.style.setProperty("--dy", `${Math.sin(ang) * dist}px`);
    shard.style.setProperty("--sz", `${6 + Math.random() * 12}px`);
    shard.style.setProperty("--hue", String(hue + (Math.random() - 0.5) * 20));
    punchFx.appendChild(shard);
    setTimeout(() => shard.remove(), 520);
  }
}

function hitPunchOrb(orb, clientX, clientY) {
  if (orb.dataset.hit === "1") return;
  orb.dataset.hit = "1";
  const rect = orb.getBoundingClientRect();
  const arenaRect = punchArena.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = (clientX ?? cx) - cx;
  const dy = (clientY ?? cy) - cy;
  const len = Math.hypot(dx, dy) || 1;
  const power = 70 + Math.random() * 50;
  const flyX = (dx / len) * power + (Math.random() - 0.5) * 30;
  const flyY = (dy / len) * power - 40 - Math.random() * 40;
  const hue = Number(orb.style.getPropertyValue("--hue")) || 30;

  orb.style.setProperty("--fly-x", `${flyX}px`);
  orb.style.setProperty("--fly-y", `${flyY}px`);
  orb.style.setProperty("--fly-r", `${(Math.random() > 0.5 ? 1 : -1) * (50 + Math.random() * 80)}deg`);
  orb.classList.add("is-hit");

  spawnPunchFx(cx - arenaRect.left, cy - arenaRect.top, hue);
  punchArena.classList.remove("is-shake");
  void punchArena.offsetWidth;
  punchArena.classList.add("is-shake");
  setTimeout(() => punchArena.classList.remove("is-shake"), 280);

  punchTotal += 1;
  punchAlive = Math.max(0, punchAlive - 1);
  localStorage.setItem(PUNCH_KEY, String(punchTotal));

  const now = performance.now();
  if (now - punchLastHit < 650) punchCombo += 1;
  else punchCombo = 1;
  punchLastHit = now;
  flashPunchCombo();

  if (punchAlive === 0) updatePunchStat("清场！再来一批");
  else if (punchCombo >= 6) updatePunchStat("砸得真爽");
  else updatePunchStat();

  sfx(playThud);
  if (punchCombo >= 5) sfx(playPop, 0.7);
  if (navigator.vibrate) navigator.vibrate(punchCombo >= 6 ? [10, 20, 14] : 12);
  setTimeout(() => orb.remove(), 400);
}

function refillPunch(opts = {}) {
  const { announce = false } = opts;
  punchArena.querySelectorAll(".punch-orb").forEach((o) => o.remove());
  punchAlive = 0;
  const n = 10 + Math.floor(Math.random() * 3);
  for (let i = 0; i < n; i++) {
    const orb = document.createElement("button");
    orb.type = "button";
    orb.className = "punch-orb";
    const size = 42 + Math.random() * 28;
    orb.style.left = `${6 + Math.random() * 78}%`;
    orb.style.top = `${8 + Math.random() * 72}%`;
    orb.style.setProperty("--drift", `${4 + Math.random() * 8}s`);
    orb.style.setProperty("--hue", `${12 + Math.random() * 48}`);
    orb.style.setProperty("--size", `${size}px`);
    orb.setAttribute("aria-label", "砸");
    orb.addEventListener("pointerdown", (e) => {
      if (e.button != null && e.button !== 0) return;
      e.preventDefault();
      hitPunchOrb(orb, e.clientX, e.clientY);
    });
    punchArena.appendChild(orb);
    punchAlive += 1;
  }
  if (announce) {
    updatePunchStat("新一批来了");
    sfx(playWhoosh, 1.1);
  } else {
    updatePunchStat();
  }
}
document.getElementById("punchRefill").addEventListener("click", () => refillPunch({ announce: true }));

/* —— Wood fish —— */
const woodFish = document.getElementById("woodFish");
const fishMeta = document.getElementById("fishMeta");
const fishPlay = document.getElementById("fishPlay");
const fishMallet = document.getElementById("fishMallet");
function updateFishMeta() {
  fishMeta.textContent = `已敲 ${fishTotal} 下 · 心念一转`;
}
let fishHitTimer = 0;
function strikeFish() {
  woodFish.classList.remove("is-hit");
  fishMallet.classList.remove("is-strike");
  void fishPlay.offsetWidth;
  woodFish.classList.add("is-hit");
  fishMallet.classList.add("is-strike");
  clearTimeout(fishHitTimer);
  fishHitTimer = setTimeout(() => woodFish.classList.remove("is-hit"), 120);
  fishTotal += 1;
  localStorage.setItem(FISH_KEY, String(fishTotal));
  updateFishMeta();
  sfx(playKnock, 0.92 + Math.random() * 0.16);
}
woodFish.addEventListener("click", (e) => {
  e.stopPropagation();
  strikeFish();
});
fishPlay.addEventListener("click", strikeFish);
fishMallet.addEventListener("animationend", () => {
  fishMallet.classList.remove("is-strike");
});

/* —— Spinner —— */
const fidget = document.getElementById("fidget");
const spinnerFx = document.getElementById("spinnerFx");
const spinnerMeta = document.getElementById("spinnerMeta");
let spinVel = 0;
let spinAngle = 0;
let spinRaf = 0;
let spinLastSfx = 0;
let spinSparkAcc = 0;
let spinDrag = null;
const reduceSpinMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function spinSpeedLabel() {
  const v = Math.abs(spinVel);
  if (v > 28) return "呼呼转 · 别眨眼";
  if (v > 14) return "转得挺欢";
  if (v > 4) return "还在转……";
  if (v > 0) return "慢下来了";
  return "点一下加速，或滑动甩一下";
}

function spawnSpinnerSparks() {
  if (!spinnerFx || reduceSpinMotion) return;
  const rect = fidget.getBoundingClientRect();
  const stage = spinnerFx.getBoundingClientRect();
  const cx = ((rect.left + rect.width / 2 - stage.left) / stage.width) * 100;
  const cy = ((rect.top + rect.height / 2 - stage.top) / stage.height) * 100;
  const colors = ["#c9a66b", "#6f9e9a", "#d4847a", "#f0c66a", "#8fa3c4"];
  for (let i = 0; i < 3; i++) {
    const el = document.createElement("span");
    const ang = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 50;
    el.className = "spinner-spark";
    el.style.setProperty("--x", `${cx + (Math.random() - 0.5) * 8}%`);
    el.style.setProperty("--y", `${cy + (Math.random() - 0.5) * 8}%`);
    el.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(ang) * dist}px`);
    el.style.setProperty("--c", colors[i % colors.length]);
    spinnerFx.appendChild(el);
    setTimeout(() => el.remove(), 560);
  }
}

function applySpinVisual() {
  const v = Math.min(1, Math.abs(spinVel) / 36);
  fidget.style.setProperty("--spin-glow", v.toFixed(3));
  fidget.style.setProperty("--spin-blur", reduceSpinMotion ? "0px" : `${(v * 1.2).toFixed(2)}px`);
  fidget.classList.toggle("is-fast", v > 0.55);
  const wobble = v < 0.25 && v > 0 ? Math.sin(spinAngle * 0.08) * (1 - v * 4) * 2.5 : 0;
  fidget.style.transform = `rotate(${spinAngle}deg) translateX(${wobble.toFixed(2)}px)`;
  if (spinnerMeta) spinnerMeta.textContent = spinSpeedLabel();
}

function tickSpin(now) {
  spinAngle += spinVel;
  const friction = Math.abs(spinVel) > 20 ? 0.992 : 0.984;
  spinVel *= friction;
  if (Math.abs(spinVel) < 0.04) spinVel = 0;
  applySpinVisual();

  if (Math.abs(spinVel) > 12) {
    spinSparkAcc += Math.abs(spinVel) * 0.02;
    if (spinSparkAcc > 1) {
      spinSparkAcc = 0;
      spawnSpinnerSparks();
    }
  }

  if (Math.abs(spinVel) > 6 && now - spinLastSfx > Math.max(90, 320 - Math.abs(spinVel) * 6)) {
    spinLastSfx = now;
    sfx(playSpin, 0.85 + Math.min(0.7, Math.abs(spinVel) * 0.025) + Math.random() * 0.1);
  }

  if (spinVel !== 0) spinRaf = requestAnimationFrame(tickSpin);
  else {
    spinRaf = 0;
    applySpinVisual();
  }
}

function boostSpin(amount) {
  spinVel += amount;
  spinVel = Math.max(-48, Math.min(48, spinVel));
  sfx(playSpin, 1.05 + Math.random() * 0.35);
  if (navigator.vibrate) navigator.vibrate(8);
  if (!spinRaf) spinRaf = requestAnimationFrame(tickSpin);
  else applySpinVisual();
}

fidget.addEventListener("pointerdown", (e) => {
  if (e.button != null && e.button !== 0) return;
  e.preventDefault();
  spinDrag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    t: performance.now(),
    moved: false,
  };
  fidget.setPointerCapture?.(e.pointerId);
});

fidget.addEventListener("pointermove", (e) => {
  if (!spinDrag || e.pointerId !== spinDrag.id) return;
  const dx = e.clientX - spinDrag.x;
  const dy = e.clientY - spinDrag.y;
  if (Math.hypot(dx, dy) > 6) spinDrag.moved = true;
  const rect = fidget.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const ax = spinDrag.x - cx;
  const ay = spinDrag.y - cy;
  const torque = (ax * dy - ay * dx) * 0.08;
  spinVel += torque;
  spinVel = Math.max(-48, Math.min(48, spinVel));
  spinDrag.x = e.clientX;
  spinDrag.y = e.clientY;
  spinDrag.t = performance.now();
  if (!spinRaf) spinRaf = requestAnimationFrame(tickSpin);
});

function endSpinDrag(e) {
  if (!spinDrag || (e && e.pointerId !== spinDrag.id)) return;
  if (!spinDrag.moved) {
    const dir = Math.sign(spinVel) || (Math.random() > 0.5 ? 1 : -1);
    boostSpin(dir * (16 + Math.random() * 12));
  } else {
    sfx(playSpin, 1.2 + Math.random() * 0.3);
    if (!spinRaf) spinRaf = requestAnimationFrame(tickSpin);
  }
  spinDrag = null;
}

fidget.addEventListener("pointerup", endSpinDrag);
fidget.addEventListener("pointercancel", endSpinDrag);

/* —— Jelly —— */
const jelly = document.getElementById("jelly");
const jellyFx = document.getElementById("jellyFx");
const jellyMeta = document.getElementById("jellyMeta");
const jellyFlavors = document.getElementById("jellyFlavors");
const jellyCup = document.querySelector(".jelly-cup");
let jellyOx = 0.5;
let jellyOy = 0.5;
let jellyVx = 0;
let jellyVy = 0;
let jellySx = 1;
let jellySy = 1;
let jellyDent = 0;
let jellySwirl = 0;
let jellyRaf = 0;
let jellyPoking = false;
let jellyPointerId = null;
let jellyLastX = 0.5;
let jellyLastY = 0.5;
let jellyDragAcc = 0;
let jellyPokeCount = 0;
const reduceJellyMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const JELLY_LINES = ["Q弹……", "表面起小窝了", "黏乎乎的", "果肉在晃", "透亮亮的"];
const JELLY_HARD = ["差点戳穿！", "整杯都在晃", "顶上的樱桃也晃了", "涟漪散开啦"];
const JELLY_FLAVOR_HINT = { berry: "莓果味", matcha: "抹茶味", grape: "葡萄味", citrus: "柑橘味" };

function jellyStagePoint(nx, ny) {
  const rect = jelly.getBoundingClientRect();
  const stage = jellyFx.getBoundingClientRect();
  return {
    x: ((rect.left + nx * rect.width - stage.left) / stage.width) * 100,
    y: ((rect.top + ny * rect.height - stage.top) / stage.height) * 100,
  };
}

function spawnJellyBlobs(hard) {
  if (!jellyFx || reduceJellyMotion) return;
  const pt = jellyStagePoint(jellyOx, jellyOy);
  const n = hard ? 7 : 4;
  for (let i = 0; i < n; i++) {
    const el = document.createElement("span");
    const ang = Math.random() * Math.PI * 2;
    const dist = 18 + Math.random() * (hard ? 48 : 32);
    el.className = "jelly-blob";
    el.style.setProperty("--x", `${pt.x}%`);
    el.style.setProperty("--y", `${pt.y}%`);
    el.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(ang) * dist - 10}px`);
    el.style.setProperty("--sz", `${7 + Math.random() * 12}px`);
    jellyFx.appendChild(el);
    setTimeout(() => el.remove(), 620);
  }
}

function spawnJellyRipples(hard) {
  if (!jellyFx || reduceJellyMotion) return;
  const pt = jellyStagePoint(jellyOx, jellyOy);
  const n = hard ? 3 : 2;
  for (let i = 0; i < n; i++) {
    const el = document.createElement("span");
    el.className = "jelly-ripple";
    el.style.setProperty("--x", `${pt.x}%`);
    el.style.setProperty("--y", `${pt.y}%`);
    el.style.setProperty("--sz", `${22 + i * 14}px`);
    el.style.animationDelay = `${i * 0.07}s`;
    jellyFx.appendChild(el);
    setTimeout(() => el.remove(), 780);
  }
}

function spawnJellyString(x0, y0, x1, y1) {
  if (!jellyFx || reduceJellyMotion) return;
  const a = jellyStagePoint(x0, y0);
  const b = jellyStagePoint(x1, y1);
  const dx = ((b.x - a.x) / 100) * jellyFx.clientWidth;
  const dy = ((b.y - a.y) / 100) * jellyFx.clientHeight;
  const len = Math.hypot(dx, dy);
  if (len < 10) return;
  const el = document.createElement("span");
  el.className = "jelly-string";
  el.style.setProperty("--x", `${a.x}%`);
  el.style.setProperty("--y", `${a.y}%`);
  el.style.setProperty("--len", `${len}px`);
  el.style.setProperty("--thick", `${2.2 + Math.min(4, len / 40)}px`);
  el.style.setProperty("--rot", `${(Math.atan2(dy, dx) * 180) / Math.PI}deg`);
  jellyFx.appendChild(el);
  setTimeout(() => el.remove(), 480);
}

function applyJellyLook() {
  const pullX = (jellyOx - 0.5) * 0.2;
  const pullY = (jellyOy - 0.5) * 0.16;
  const skew = (jellyOx - 0.5) * jellyDent * 4;
  jelly.style.transform = `scale(${jellySx.toFixed(3)}, ${jellySy.toFixed(3)}) translate(${(pullX * 14).toFixed(
    1
  )}px, ${(pullY * 10).toFixed(1)}px) skewX(${skew.toFixed(2)}deg)`;
  jelly.style.setProperty("--dent-x", `${(jellyOx * 100).toFixed(1)}%`);
  jelly.style.setProperty("--dent-y", `${(jellyOy * 100).toFixed(1)}%`);
  jelly.style.setProperty("--dent-d", jellyDent.toFixed(3));
  jelly.style.setProperty("--swirl", `${jellySwirl.toFixed(1)}deg`);
  const lagX = (jellyOx - 0.5) * 18;
  const lagY = (jellyOy - 0.5) * 14;
  jelly.style.setProperty("--bit-dx", `${lagX.toFixed(1)}px`);
  jelly.style.setProperty("--bit-dy", `${lagY.toFixed(1)}px`);
  if (jellyCup) {
    jellyCup.style.transform = `translate(${(pullX * 6).toFixed(1)}px, ${(pullY * 4).toFixed(1)}px)`;
  }
}

function tickJelly() {
  if (jellyPoking) return;
  jellyVx += (1 - jellySx) * 0.16;
  jellyVy += (1 - jellySy) * 0.16;
  jellyVx *= 0.88;
  jellyVy *= 0.88;
  jellySx += jellyVx;
  jellySy += jellyVy;
  jellyOx += (0.5 - jellyOx) * 0.07;
  jellyOy += (0.5 - jellyOy) * 0.07;
  jellyDent *= 0.92;
  jellySwirl += jellyVx * 40;
  applyJellyLook();
  const settled =
    Math.abs(jellySx - 1) < 0.004 &&
    Math.abs(jellySy - 1) < 0.004 &&
    Math.abs(jellyVx) < 0.002 &&
    jellyDent < 0.02;
  if (settled) {
    jellySx = 1;
    jellySy = 1;
    jellyDent = 0;
    jellyOx = jellyOy = 0.5;
    jelly.style.transform = "";
    jelly.style.setProperty("--dent-d", "0");
    jelly.style.setProperty("--bit-dx", "0px");
    jelly.style.setProperty("--bit-dy", "0px");
    if (jellyCup) jellyCup.style.transform = "";
    jelly.classList.remove("is-jiggle");
    jellyRaf = 0;
    return;
  }
  jellyRaf = requestAnimationFrame(tickJelly);
}

function startJellyJiggle() {
  jelly.classList.add("is-jiggle");
  if (!jellyRaf) jellyRaf = requestAnimationFrame(tickJelly);
}

function jellyHint(hard) {
  const pool = hard ? JELLY_HARD : JELLY_LINES;
  return pool[Math.floor(Math.random() * pool.length)];
}

jelly.addEventListener("pointerdown", (e) => {
  if (e.button != null && e.button !== 0) return;
  e.preventDefault();
  jellyPoking = true;
  jellyPointerId = e.pointerId;
  jellyDragAcc = 0;
  cancelAnimationFrame(jellyRaf);
  jellyRaf = 0;
  const rect = jelly.getBoundingClientRect();
  jellyOx = Math.max(0.12, Math.min(0.88, (e.clientX - rect.left) / rect.width));
  jellyOy = Math.max(0.12, Math.min(0.88, (e.clientY - rect.top) / rect.height));
  jellyLastX = jellyOx;
  jellyLastY = jellyOy;
  const squash = 0.18;
  jellySx = 1 + squash * 0.55 + Math.abs(jellyOx - 0.5) * 0.1;
  jellySy = 1 - squash + Math.abs(jellyOy - 0.5) * 0.08;
  jellyDent = 0.55;
  jellySwirl += (jellyOx - 0.5) * 50;
  jelly.classList.remove("is-jiggle");
  jelly.classList.add("is-poke");
  jelly.setPointerCapture?.(e.pointerId);
  applyJellyLook();
  spawnJellyRipples(false);
  sfx(playSquish, 0.5 + Math.random() * 0.3);
  if (navigator.vibrate) navigator.vibrate(10);
  if (jellyMeta) jellyMeta.textContent = "戳出小窝了……";
});

jelly.addEventListener("pointermove", (e) => {
  if (!jellyPoking || e.pointerId !== jellyPointerId) return;
  const rect = jelly.getBoundingClientRect();
  const nx = Math.max(0.12, Math.min(0.88, (e.clientX - rect.left) / rect.width));
  const ny = Math.max(0.12, Math.min(0.88, (e.clientY - rect.top) / rect.height));
  const dx = nx - jellyLastX;
  const dy = ny - jellyLastY;
  const dist = Math.hypot(dx, dy);
  if (dist > 0.04) {
    spawnJellyString(jellyLastX, jellyLastY, nx, ny);
    jellyDragAcc += dist;
    jellySwirl += dx * 80;
    jellyDent = Math.min(1, jellyDent + dist * 0.8);
    jellyLastX = nx;
    jellyLastY = ny;
    if (jellyDragAcc > 0.18) {
      jellyDragAcc = 0;
      sfx(playSquish, 0.35 + Math.random() * 0.2);
      if (navigator.vibrate) navigator.vibrate(6);
    }
  }
  jellyOx = nx;
  jellyOy = ny;
  jellySx = 1 + 0.08 + Math.abs(jellyOx - 0.5) * 0.12;
  jellySy = 1 - 0.14 - Math.min(0.08, jellyDent * 0.1);
  applyJellyLook();
});

function endJellyPoke(playSound = true) {
  if (!jellyPoking) return;
  jellyPoking = false;
  jellyPointerId = null;
  jelly.classList.remove("is-poke");
  const hard = jellyDent > 0.75 || jellySy < 0.84;
  jellyVx = (1 - jellySx) * -0.32;
  jellyVy = (1 - jellySy) * -0.38;
  jellyDent = Math.max(jellyDent, hard ? 0.7 : 0.4);
  jellyPokeCount += 1;
  spawnJellyBlobs(hard);
  spawnJellyRipples(hard);
  startJellyJiggle();
  if (playSound) {
    sfx(playBounce, hard ? 0.85 : 1.05);
    if (hard) sfx(playPop, 0.55);
  }
  if (navigator.vibrate) navigator.vibrate(hard ? [8, 24, 10] : 6);
  if (jellyMeta) {
    const gag = jellyPokeCount % 7 === 0 ? "顶上那颗也想跳下来" : jellyHint(hard);
    jellyMeta.textContent = gag;
  }
}

jelly.addEventListener("pointerup", (e) => {
  if (e.pointerId !== jellyPointerId) return;
  endJellyPoke(true);
});
jelly.addEventListener("pointercancel", () => endJellyPoke(false));

jellyFlavors?.addEventListener("click", (e) => {
  const btn = e.target.closest(".jelly-flavor");
  if (!btn) return;
  const flavor = btn.dataset.flavor;
  jelly.dataset.flavor = flavor;
  jellyFlavors.querySelectorAll(".jelly-flavor").forEach((b) => {
    b.classList.toggle("is-active", b === btn);
  });
  sfx(playClick, 0.9);
  if (jellyMeta) jellyMeta.textContent = `换成${JELLY_FLAVOR_HINT[flavor] || "新口味"}啦`;
});

document.getElementById("jellyReset").addEventListener("click", () => {
  jellyPoking = false;
  cancelAnimationFrame(jellyRaf);
  jellyRaf = 0;
  jellyVx = jellyVy = 0;
  jellySx = jellySy = 1;
  jellyOx = jellyOy = 0.5;
  jellyDent = 0;
  jellySwirl = 0;
  jelly.classList.remove("is-poke", "is-jiggle");
  jelly.style.transform = "";
  jelly.style.setProperty("--dent-d", "0");
  jelly.style.setProperty("--swirl", "0deg");
  jelly.style.setProperty("--bit-dx", "0px");
  jelly.style.setProperty("--bit-dy", "0px");
  if (jellyCup) jellyCup.style.transform = "";
  sfx(playClick, 0.85);
  if (jellyMeta) jellyMeta.textContent = "表面又平了";
});

/* —— Drums —— */
const drumPad = document.getElementById("drumPad");
const drumMeta = document.getElementById("drumMeta");
/* Pitch stays near 1 — voice index carries timbre; old 0.72/0.88 buried kick/tom */
const DRUM_NOTES = [0.98, 1.02, 1.06, 1.12, 1.2, 1.3];
let drumCombo = 0;
let drumLastHit = 0;
let drumComboTimer = 0;

function nudgeDrumNeighbors(index) {
  const pads = [...drumPad.querySelectorAll(".drum-btn")];
  for (const j of [index - 1, index + 1, index - 3, index + 3]) {
    const n = pads[j];
    if (!n) continue;
    if (Math.abs((j % 3) - (index % 3)) > 1) continue;
    n.classList.remove("is-nudge");
    void n.offsetWidth;
    n.classList.add("is-nudge");
    setTimeout(() => n.classList.remove("is-nudge"), 280);
  }
}

function hitDrum(pad, pitch, index) {
  pad.classList.remove("is-hit");
  void pad.offsetWidth;
  pad.classList.add("is-hit");

  const ripple = document.createElement("span");
  ripple.className = "drum-ripple";
  ripple.style.setProperty("--i", String(index));
  pad.appendChild(ripple);
  setTimeout(() => ripple.remove(), 460);
  setTimeout(() => pad.classList.remove("is-hit"), 140);

  nudgeDrumNeighbors(index);

  const now = performance.now();
  if (now - drumLastHit < 420) drumCombo += 1;
  else drumCombo = 1;
  drumLastHit = now;
  drumPad.classList.toggle("is-hot", drumCombo >= 5);
  clearTimeout(drumComboTimer);
  drumComboTimer = setTimeout(() => {
    drumCombo = 0;
    drumPad.classList.remove("is-hot");
    if (drumMeta) drumMeta.textContent = "连敲会亮起来";
  }, 900);

  if (drumMeta) {
    drumMeta.textContent =
      drumCombo >= 10 ? `节奏爆炸 ×${drumCombo}` : drumCombo >= 5 ? `连敲 ×${drumCombo}` : "乱敲也是节奏";
  }

  // Six distinct voices (kick→rim); pitch jitter inside playDrum
  sfx(playDrum, index, pitch * (0.94 + Math.random() * 0.12));
  if (drumCombo >= 5 && drumCombo % 4 === 0) sfx(playClick, 0.9 + Math.random() * 0.25);
  if (navigator.vibrate) navigator.vibrate(index < 2 ? 14 : 8);
}

function buildDrums() {
  drumPad.innerHTML = "";
  DRUM_NOTES.forEach((p, i) => {
    const pad = document.createElement("button");
    pad.type = "button";
    pad.className = "drum-btn";
    pad.style.setProperty("--i", String(i));
    pad.setAttribute("aria-label", `鼓 ${i + 1}`);
    pad.addEventListener("pointerdown", (e) => {
      if (e.button != null && e.button !== 0) return;
      e.preventDefault();
      hitDrum(pad, p, i);
    });
    drumPad.appendChild(pad);
  });
}

/* —— Scratch —— */
const scratchCanvas = document.getElementById("scratchCanvas");
const scratchCtx = scratchCanvas.getContext("2d", { willReadFrequently: true });
const scratchPrize = document.getElementById("scratchPrize");
const scratchWrap = document.getElementById("scratchWrap") || scratchCanvas?.parentElement;
const scratchFx = document.getElementById("scratchFx");
const scratchMeta = document.getElementById("scratchMeta");
const scratchHint = document.getElementById("scratchHint");
const PRIZES = [
  "你已经够努力了",
  "这件事可以明天再说",
  "喘口气，没事的",
  "你值得被好好对待",
  "先顾好自己",
  "不完美也没关系",
  "此刻你安全",
  "放下也是一种完成",
  "慢慢来也很好",
  "今天的你很可爱",
  "今天可以偷懒一点点",
  "你的感受是真的",
  "世界不会因此塌掉",
  "先喝口水再说",
  "你不是一个人",
  "允许自己发呆",
  "错了也还能改",
  "今晚早点睡吧",
  "别跟自己较劲",
  "这一刻够好了",
  "你已经很勇敢了",
  "烦恼可以寄存在这里",
  "没回消息也没关系",
  "空白页也是休息",
  "你值得被听见",
  "先把肩膀放下来",
  "运气正在排队",
  "小确幸正在靠近",
  "今天也算过关了",
  "哭完还可以笑",
  "你比想象中坚韧",
  "事情会慢慢清楚",
  "别急着有结论",
  "好吃的在等你",
  "阳光也会分你一份",
  "你的节奏刚刚好",
  "累了就先躺平",
  "道歉可以晚点",
  "不想解释也行",
  "你配得上温柔",
  "今天刮中安慰奖",
  "心情可以打草稿",
  "先把裤腰带松一松",
  "大脑可以关机五分钟",
  "你没有落后",
  "慢半拍也挺酷",
  "雨停了就出门",
  "猫猫祝福你一下",
  "狗狗也说你很好",
  "宇宙给你比个心",
  "这张卡替你松绑",
  "别把压力当勋章",
  "你已经做到很多了",
  "明天的事明天烦",
  "此刻只需要呼吸",
  "把闹钟再推迟一次",
  "零食是合法安慰",
  "你的笑话很好笑",
  "平凡日子也闪光",
  "你不是麻烦精",
  "有人记得你的好",
  "今晚月亮站你这边",
  "发呆不算浪费生命",
  "你的边界很珍贵",
  "说「不」也可以很温柔",
  "先洗个热水澡",
  "袜子配对也是胜利",
  "床会原谅你赖一会儿",
  "窗外风很轻",
  "你的名字值得被喊",
  "今天的天空偏爱你",
  "把担忧折成纸飞机",
  "答案会自己走过来",
  "你已经比昨天轻一点",
  "允许自己笨拙",
  "完美是可选配件",
  "先把表情放松",
  "心里那团线会解开",
  "你值得慢慢来",
  "这一刮，好运+1",
  "小幸运贴在你身后",
  "今天可以不做英雄",
  "软一点也是力量",
  "你的存在本身就够",
  "把「应该」先收起来",
  "世界很大，你先歇歇",
  "茶凉了可以再泡",
  "你的故事还在写",
  "别怕重新开始",
  "安静也是一种陪伴",
  "你已经很会照顾人了",
  "现在轮到照顾自己",
  "笑一下也算完成任务",
  "手机可以翻面趴下",
  "窗外有鸟替你唱歌",
  "你的步伐不用赶",
  "好运从脚底板冒上来",
  "今天的你气味很好",
  "把委屈交给风吹走",
  "你配得上好天气",
  "小事也可以庆祝",
  "先把窗帘拉开一点",
  "咖啡因和勇气都加满",
  "你的直觉大致靠谱",
  "迷路也算探索",
  "今天刮出温柔款",
  "别跟过往讨债",
  "新页从现在开始",
  "你值得被偏爱",
  "累了就眨眼三次",
  "口袋里藏着小确幸",
  "你不是待办事项",
  "先对自己说声谢谢",
  "尴尬会自己蒸发",
  "你比镜子里更漂亮",
  "把叹气换成深呼吸",
  "今天允许摆烂半小时",
  "星星看见你了",
  "你的努力有回声",
  "不急着被理解",
  "先把鞋子踢掉",
  "心可以暂时关机",
  "你已经很会撑了",
  "现在可以松手了",
  "好运正在投递中",
  "这句只给你听",
  "烦恼过期作废",
  "你值得被抱抱",
  "今天也算奇迹日",
  "把「快点」先删掉",
  "你的慢是体贴",
  "世界欠你一朵云",
  "先把笑容借给自己",
  "你没有多余",
  "此刻刚刚好",
  "刮开的是好运券",
  "你的温柔有人收到",
  "先把灯调暗一点",
  "睡意是合法通行证",
  "你已经赢得休息权",
  "把压力洗掉一层",
  "今天的风替你顺毛",
  "你配得上好吃的",
  "别把自己当机器",
  "心跳还在，就够了",
  "把「对不起」留给真错",
  "你的想法有重量",
  "先把窗帘后的光请进",
  "今天刮中「可以的」",
  "你比焦虑更厉害",
  "把明天的清单折小",
  "你值得被等一等",
  "世界不会催你",
  "先把自己抱紧",
  "这一下算数了",
  "你已经很棒了呀",
  "运气偏心你一点点",
  "把皱眉展平",
  "今天可以只做旁观",
  "你的沉默也有意义",
  "先把水杯装满",
  "烦恼可以分期付款",
  "你值得被夸一句",
  "把「还不够」扔掉",
  "今天的路不陡",
  "你已经走到这里了",
  "把紧张揉软",
  "好运敲门了请开门",
  "你配得上慢动作",
  "先把外套脱掉歇歇",
  "心可以摆烂一下午",
  "你不是别人的镜子",
  "把比较键关掉",
  "今天刮中「没事」",
  "你的存在很轻很暖",
  "先对自己眨眨眼",
  "世界替你留了位子",
  "把「必须」换成「可以」",
  "你已经很会撑场了",
  "现在轮到被照顾",
  "好运卡永久有效",
  "这句安慰可反复用",
  "你值得被记得",
  "先把肩膀沉下去",
  "今天也算偷偷赢了",
  "把焦虑晾在阳台",
  "你的节奏不用对齐",
  "先把袜子脱掉踩地",
  "心可以放假半日",
  "你配得上好消息",
  "把「快点好」改成「慢慢好」",
  "今天刮中「没事啦」",
  "你已经很用力了",
  "现在可以轻轻放下",
  "好运在隔壁等你",
  "这张卡说：可以歇",
  "你值得被温柔对待",
  "先把眉心松开",
  "今天允许什么都不想",
  "把压力退订一下",
  "你的普通也很珍贵",
  "先把呼吸放慢两拍",
  "世界对你点头了",
  "把「失败」改名「练习」",
  "你已经够好了",
  "现在只需要在场",
  "好运正在加载中…",
  "这句给你续杯勇气",
  "你值得被偏心",
  "先把拳头松开",
  "今天可以只吃饭睡觉",
  "把委屈写成情书撕掉",
  "你的慢是一种优雅",
  "先把闹钟扔远一点",
  "心可以泡在热水里",
  "你配得上被懂",
  "把「不够格」撕掉",
  "今天刮中「轻松款」",
  "你已经走很远了",
  "现在可以抬头看看天",
  "好运贴在你鞋底",
  "这句只在此刻生效",
  "你值得被庆祝",
  "先把外套口袋清空",
  "今天允许迟到十分钟",
  "把紧张交给椅子",
  "你的存在本身发光",
  "先对自己说「辛苦了」",
  "世界给你留了缝隙",
  "把「马上」换成「待会」",
  "你已经很会保护自己了",
  "现在可以卸下盔甲",
  "好运券背面写着你的名字",
  "这句安慰可随身携带",
  "你值得被好好抱住",
  "先把脚丫泡热水",
  "今天可以不做第一名",
  "把比较心晒干收起",
  "你的平凡里有星光",
  "先把窗帘留一道缝",
  "心可以短暂失联",
  "你配得上好结局",
  "把「应该更好」关掉",
  "今天刮中「安心」",
  "你已经很温柔了",
  "现在可以慢慢眨眼",
  "好运从窗台爬进来",
  "这句给你盖章：合格",
  "你值得被耐心等待",
  "先把肩膀往后松",
  "今天允许只完成一件事",
  "把压力折成千纸鹤",
  "你的故事值得被听完",
  "先把水杯举起来干杯",
  "世界对你说「欢迎」",
  "把「不够快」退货",
  "你已经赢过很多夜晚",
  "现在可以安心发呆",
  "好运在下一刮等你",
];
let prizeBag = [];
let lastPrize = "";

function refillPrizeBag() {
  prizeBag = PRIZES.slice();
  for (let i = prizeBag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [prizeBag[i], prizeBag[j]] = [prizeBag[j], prizeBag[i]];
  }
  if (prizeBag.length > 1 && prizeBag[prizeBag.length - 1] === lastPrize) {
    const swap = Math.floor(Math.random() * (prizeBag.length - 1));
    [prizeBag[swap], prizeBag[prizeBag.length - 1]] = [prizeBag[prizeBag.length - 1], prizeBag[swap]];
  }
}

function pickPrize() {
  if (!prizeBag.length) refillPrizeBag();
  let text = prizeBag.pop();
  if (text === lastPrize && prizeBag.length) {
    const alt = prizeBag.pop();
    prizeBag.push(text);
    text = alt;
  }
  lastPrize = text;
  return text;
}

const SCRATCH_PALETTES = [
  { id: "gold", c: "#f0c66a", soft: "rgba(240,198,106,0.35)", glow: "rgba(201,166,107,0.55)" },
  { id: "cream", c: "#f2e6c9", soft: "rgba(242,230,201,0.3)", glow: "rgba(242,230,201,0.4)" },
  { id: "teal", c: "#8fd4c8", soft: "rgba(111,158,154,0.35)", glow: "rgba(143,212,200,0.5)" },
  { id: "coral", c: "#f0a07a", soft: "rgba(224,122,74,0.32)", glow: "rgba(240,160,122,0.5)" },
  { id: "rose", c: "#e8a0b8", soft: "rgba(216,130,160,0.32)", glow: "rgba(232,160,184,0.48)" },
  { id: "lilac", c: "#c4b0e8", soft: "rgba(160,140,210,0.32)", glow: "rgba(196,176,232,0.5)" },
  { id: "sky", c: "#9ec4f0", soft: "rgba(122,159,196,0.32)", glow: "rgba(158,196,240,0.5)" },
  { id: "mint", c: "#a8e0b8", soft: "rgba(120,180,140,0.32)", glow: "rgba(168,224,184,0.48)" },
];
const SCRATCH_FORMS = [
  { id: "serif", form: "serif", perChar: false },
  { id: "tilt", form: "tilt", perChar: false },
  { id: "outline", form: "outline", perChar: false },
  { id: "stamp", form: "stamp", perChar: false },
  { id: "hand", form: "hand", perChar: false },
  { id: "ticket", form: "ticket", perChar: false },
  { id: "giant", form: "giant", perChar: false },
  { id: "soft", form: "soft", perChar: false },
  { id: "rainbow", form: "rainbow", perChar: true },
  { id: "wave", form: "wave", perChar: true },
  { id: "stack", form: "stack", perChar: true },
  { id: "scatter", form: "scatter", perChar: true },
  { id: "bounce", form: "bounce", perChar: true },
];
const reduceScratchMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const SCRATCH_REVEAL_AT = 0.4;
let scratching = false;
let scratchLast = null;
let scratchRevealed = false;
let scratchLastSfx = 0;
let scratchDustAcc = 0;
let scratchCheckAcc = 0;
let scratchPointerId = null;
let scratchPressure = 0.5;
let scratchRevealRaf = 0;
let scratchPrizePlain = "";

function setScratchMeta(text) {
  if (scratchMeta) scratchMeta.textContent = text;
}

function pickScratchStyle() {
  const palette = SCRATCH_PALETTES[Math.floor(Math.random() * SCRATCH_PALETTES.length)];
  const form = SCRATCH_FORMS[Math.floor(Math.random() * SCRATCH_FORMS.length)];
  return { palette, form };
}

function renderScratchPrize(text, style) {
  const { palette, form } = style;
  scratchPrizePlain = text;
  scratchPrize.className = `scratch-prize scratch-tone-${palette.id} scratch-form-${form.form}`;
  scratchPrize.style.setProperty("--prize-c", palette.c);
  scratchPrize.style.setProperty("--prize-soft", palette.soft);
  scratchPrize.style.setProperty("--prize-glow", palette.glow);
  scratchPrize.style.setProperty("--prize-tilt", `${(Math.random() * 10 - 5).toFixed(1)}deg`);
  scratchPrize.style.setProperty("--prize-track", `${(0.02 + Math.random() * 0.12).toFixed(3)}em`);

  if (form.form === "stack") {
    scratchPrize.style.setProperty("--stack-n", String([...text].length || 1));
  } else {
    scratchPrize.style.removeProperty("--stack-n");
  }

  if (form.perChar) {
    const chars = [...text];
    scratchPrize.innerHTML = chars
      .map((ch, i) => {
        const rot = form.form === "scatter" ? (Math.random() * 28 - 14).toFixed(1) : ((i % 2 ? 1 : -1) * (3 + (i % 4))).toFixed(1);
        const dy = form.form === "wave" ? Math.sin(i * 0.9) * 10 : form.form === "bounce" ? (i % 2 ? -6 : 6) : 0;
        const safe = ch === " " ? "&nbsp;" : ch;
        return `<span class="scratch-ch" style="--i:${i};--ch-rot:${rot}deg;--ch-dy:${dy}px">${safe}</span>`;
      })
      .join("");
  } else {
    scratchPrize.textContent = text;
  }
}

function paintScratchFoil(w, h) {
  scratchCtx.globalCompositeOperation = "source-over";
  const base = scratchCtx.createLinearGradient(0, 0, w, h);
  base.addColorStop(0, "#7a8494");
  base.addColorStop(0.22, "#c8d0dc");
  base.addColorStop(0.4, "#9aa4b4");
  base.addColorStop(0.58, "#d6dde8");
  base.addColorStop(0.78, "#8e98a8");
  base.addColorStop(1, "#6e7888");
  scratchCtx.fillStyle = base;
  scratchCtx.fillRect(0, 0, w, h);

  // Holo bands
  const holo = scratchCtx.createLinearGradient(0, 0, w, h * 0.2);
  holo.addColorStop(0, "rgba(111,158,154,0)");
  holo.addColorStop(0.25, "rgba(143,212,200,0.12)");
  holo.addColorStop(0.45, "rgba(196,176,232,0.1)");
  holo.addColorStop(0.65, "rgba(240,198,106,0.12)");
  holo.addColorStop(0.85, "rgba(158,196,240,0.1)");
  holo.addColorStop(1, "rgba(255,255,255,0)");
  scratchCtx.fillStyle = holo;
  scratchCtx.fillRect(0, 0, w, h);

  const sheen = scratchCtx.createLinearGradient(w * 0.1, 0, w * 0.55, h);
  sheen.addColorStop(0, "rgba(255,255,255,0)");
  sheen.addColorStop(0.42, "rgba(255,255,255,0.34)");
  sheen.addColorStop(0.5, "rgba(255,255,255,0.08)");
  sheen.addColorStop(0.58, "rgba(255,255,255,0.22)");
  sheen.addColorStop(1, "rgba(255,255,255,0)");
  scratchCtx.fillStyle = sheen;
  scratchCtx.fillRect(0, 0, w, h);

  // Brushed metal
  scratchCtx.save();
  scratchCtx.globalAlpha = 0.11;
  for (let y = 0; y < h; y += 2) {
    scratchCtx.strokeStyle = y % 4 === 0 ? "#eef2f8" : "#3a4454";
    scratchCtx.lineWidth = 1;
    scratchCtx.beginPath();
    scratchCtx.moveTo(0, y + Math.random());
    scratchCtx.lineTo(w, y + (Math.random() - 0.5) * 2);
    scratchCtx.stroke();
  }
  scratchCtx.restore();

  // Speckle
  for (let i = 0; i < Math.floor((w * h) / 280); i++) {
    const gx = Math.random() * w;
    const gy = Math.random() * h;
    const a = 0.05 + Math.random() * 0.14;
    scratchCtx.fillStyle = Math.random() > 0.42 ? `rgba(255,255,255,${a})` : `rgba(28,34,46,${a * 0.95})`;
    scratchCtx.fillRect(gx, gy, 1 + Math.random() * 2.2, 1 + Math.random() * 2.2);
  }

  // Embossed frame
  scratchCtx.strokeStyle = "rgba(255,255,255,0.22)";
  scratchCtx.lineWidth = 1.5;
  scratchCtx.strokeRect(10.5, 10.5, w - 21, h - 21);
  scratchCtx.strokeStyle = "rgba(20,24,32,0.28)";
  scratchCtx.strokeRect(12.5, 12.5, w - 25, h - 25);

  const vig = scratchCtx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.15, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(14,18,26,0.32)");
  scratchCtx.fillStyle = vig;
  scratchCtx.fillRect(0, 0, w, h);

  scratchCtx.textAlign = "center";
  scratchCtx.textBaseline = "middle";
  scratchCtx.font = "600 17px Outfit, Noto Sans SC, sans-serif";
  scratchCtx.fillStyle = "rgba(255,255,255,0.45)";
  scratchCtx.fillText("刮开这里", w / 2, h / 2 - 1);
  scratchCtx.fillStyle = "rgba(20,24,32,0.3)";
  scratchCtx.fillText("刮开这里", w / 2, h / 2 + 1);
  scratchCtx.fillStyle = "rgba(36,44,58,0.58)";
  scratchCtx.fillText("刮开这里", w / 2, h / 2);
  scratchCtx.font = "500 11px Outfit, Noto Sans SC, sans-serif";
  scratchCtx.fillStyle = "rgba(30,36,48,0.42)";
  scratchCtx.fillText("SCRATCH", w / 2, h / 2 + 22);
}

function resetScratch() {
  cancelAnimationFrame(scratchRevealRaf);
  scratchRevealRaf = 0;
  scratchRevealed = false;
  scratching = false;
  scratchLast = null;
  scratchDustAcc = 0;
  scratchCheckAcc = 0;
  scratchPointerId = null;
  scratchPressure = 0.5;
  if (scratchFx) scratchFx.innerHTML = "";
  scratchWrap?.classList.remove("is-revealed", "is-gold");
  scratchWrap?.classList.add("is-resetting");
  setTimeout(() => scratchWrap?.classList.remove("is-resetting"), 360);

  const text = pickPrize();
  const style = pickScratchStyle();
  renderScratchPrize(text, style);
  scratchPrize.classList.remove("is-shown", "is-punch");
  if (style.palette.id === "gold" && (style.form.form === "stamp" || style.form.form === "giant")) {
    scratchWrap?.classList.add("is-gold");
  }

  if (scratchHint) scratchHint.textContent = "用手指慢慢刮开银箔涂层";
  setScratchMeta("刮一刮，底下有一句小安慰");

  const wrap = scratchWrap || scratchCanvas.parentElement;
  const w = Math.max(1, Math.floor(wrap.clientWidth));
  const h = 220;
  scratchCanvas.width = w;
  scratchCanvas.height = h;
  scratchCanvas.style.opacity = "";
  scratchCanvas.style.pointerEvents = "";
  paintScratchFoil(w, h);
}

function spawnScratchDust(x, y, heavy = false) {
  if (!scratchFx || reduceScratchMotion) return;
  const n = heavy ? 14 : 2 + Math.floor(Math.random() * 4);
  const colors = heavy
    ? ["#c9a66b", "#f0c66a", "#e8eef8", "#6f9e9a", "#d4b07a", "#c4b0e8", "#f0a07a"]
    : ["#c8ced8", "#aeb6c2", "#e6eef8", "#8a93a0", "#d0d6e0", "#b8c4d4"];
  for (let i = 0; i < n; i++) {
    const el = document.createElement("span");
    const ang = Math.random() * Math.PI * 2;
    const dist = (heavy ? 30 : 12) + Math.random() * (heavy ? 64 : 30);
    const flake = !heavy && Math.random() > 0.55;
    el.className = heavy && i < 6 ? "scratch-spark" : flake ? "scratch-flake" : "scratch-dust";
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    el.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(ang) * dist - (heavy ? 22 : 10)}px`);
    el.style.setProperty("--c", colors[i % colors.length]);
    el.style.setProperty("--s", `${3 + Math.random() * (heavy ? 7 : 4.5)}px`);
    el.style.setProperty("--rot", `${Math.random() * 180}deg`);
    scratchFx.appendChild(el);
    setTimeout(() => el.remove(), heavy ? 780 : 600);
  }
}

function scratchBrush(x, y, radius) {
  scratchCtx.globalCompositeOperation = "destination-out";
  scratchCtx.lineCap = "round";
  scratchCtx.lineJoin = "round";
  scratchCtx.lineWidth = radius * 2;
  scratchCtx.beginPath();
  if (scratchLast) {
    scratchCtx.moveTo(scratchLast.x, scratchLast.y);
    scratchCtx.lineTo(x, y);
  } else {
    scratchCtx.moveTo(x, y);
    scratchCtx.lineTo(x + 0.01, y);
  }
  scratchCtx.stroke();
  scratchCtx.beginPath();
  scratchCtx.arc(x, y, radius * 0.9, 0, Math.PI * 2);
  scratchCtx.fill();
  // Ragged edge crumbs
  const crumbs = 3 + Math.floor(Math.random() * 4);
  for (let i = 0; i < crumbs; i++) {
    const ox = (Math.random() - 0.5) * radius * 1.35;
    const oy = (Math.random() - 0.5) * radius * 1.35;
    scratchCtx.beginPath();
    scratchCtx.arc(x + ox, y + oy, radius * (0.18 + Math.random() * 0.32), 0, Math.PI * 2);
    scratchCtx.fill();
  }
}

function sampleScratchProgress() {
  const { width: w, height: h } = scratchCanvas;
  if (!w || !h) return 0;
  const step = 8;
  const data = scratchCtx.getImageData(0, 0, w, h).data;
  let cleared = 0;
  let total = 0;
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      total++;
      if (data[(y * w + x) * 4 + 3] < 40) cleared++;
    }
  }
  return total ? cleared / total : 0;
}

function finishScratchReveal(cx, cy) {
  if (scratchRevealed) return;
  scratchRevealed = true;
  scratching = false;
  scratchLast = null;

  const ox = cx ?? scratchCanvas.width / 2;
  const oy = cy ?? scratchCanvas.height / 2;
  const maxR = Math.hypot(scratchCanvas.width, scratchCanvas.height);
  const start = performance.now();
  const dur = reduceScratchMotion ? 0 : 420;

  const sweep = (now) => {
    const t = dur <= 0 ? 1 : Math.min(1, (now - start) / dur);
    const ease = 1 - Math.pow(1 - t, 3);
    const r = maxR * ease;
    scratchCtx.globalCompositeOperation = "destination-out";
    scratchCtx.beginPath();
    scratchCtx.arc(ox, oy, r, 0, Math.PI * 2);
    scratchCtx.fill();
    scratchCtx.beginPath();
    scratchCtx.arc(ox, oy, r * 0.92, 0, Math.PI * 2);
    scratchCtx.lineWidth = 18;
    scratchCtx.stroke();
    if (t < 1) {
      scratchRevealRaf = requestAnimationFrame(sweep);
    } else {
      scratchCtx.fillStyle = "rgba(0,0,0,1)";
      scratchCtx.fillRect(0, 0, scratchCanvas.width, scratchCanvas.height);
      scratchRevealRaf = 0;
    }
  };
  scratchRevealRaf = requestAnimationFrame(sweep);

  scratchWrap?.classList.add("is-revealed");
  scratchPrize.classList.add("is-shown", "is-punch");
  spawnScratchDust(ox, oy, true);

  sfx(playDing, 0.95 + Math.random() * 0.18);
  sfx(playWhoosh, 0.85);
  sfx(playCrack);
  if (navigator.vibrate) navigator.vibrate([10, 40, 18]);

  if (scratchHint) scratchHint.textContent = "刮开了 · 收下这句";
  setScratchMeta(scratchPrizePlain || scratchPrize.textContent);
  setTimeout(() => scratchPrize.classList.remove("is-punch"), 780);
}

function scratchAt(x, y, forceRadius) {
  if (scratchRevealed) return;
  const dist = scratchLast ? Math.hypot(x - scratchLast.x, y - scratchLast.y) : 0;
  if (scratchLast && dist < 1.15) return;

  const speed = Math.min(40, dist || 8);
  const press = 0.65 + scratchPressure * 0.7;
  const radius =
    forceRadius ??
    Math.max(12, Math.min(28, (22 - speed * 0.2) * press));
  scratchBrush(x, y, radius);

  scratchDustAcc += dist || radius;
  if (scratchDustAcc > 14) {
    scratchDustAcc = 0;
    spawnScratchDust(x, y, false);
  }

  const now = performance.now();
  if (now - scratchLastSfx > 58) {
    scratchLastSfx = now;
    const pitch = 0.85 + Math.min(0.55, speed * 0.018) + Math.random() * 0.14;
    sfx(playFoilScratch, pitch);
    if (speed > 18) sfx(playSandRake, 0.7 + Math.random() * 0.2);
    if (navigator.vibrate && speed > 10) navigator.vibrate(4);
  }

  scratchCheckAcc += dist || radius;
  if (scratchCheckAcc > 42) {
    scratchCheckAcc = 0;
    const progress = sampleScratchProgress();
    if (progress > 0.12 && progress < SCRATCH_REVEAL_AT) {
      setScratchMeta(`已经刮开 ${Math.round(progress * 100)}% · 继续`);
    }
    if (progress >= SCRATCH_REVEAL_AT) finishScratchReveal(x, y);
  }

  scratchLast = { x, y };
}

function endScratchStroke() {
  scratching = false;
  scratchLast = null;
  scratchPointerId = null;
  if (!scratchRevealed) {
    const progress = sampleScratchProgress();
    if (progress >= SCRATCH_REVEAL_AT) finishScratchReveal();
    else if (progress > 0.05) setScratchMeta(`已经刮开 ${Math.round(progress * 100)}% · 再刮几下`);
  }
}
bindPanSafePointer(scratchCanvas, {
  onDown(e) {
    if (scratchRevealed) return;
    scratching = true;
    scratchPointerId = e.pointerId;
    scratchPressure = e.pressure > 0 ? e.pressure : 0.5;
    const r = scratchCanvas.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    scratchLast = null;
    scratchAt(x, y, 17 + scratchPressure * 6);
    sfx(playClick, 0.85);
    if (navigator.vibrate) navigator.vibrate(5);
  },
  onMove(e) {
    if (!scratching || scratchRevealed) return;
    if (scratchPointerId != null && e.pointerId !== scratchPointerId) return;
    if (e.pressure > 0) scratchPressure = e.pressure;
    const r = scratchCanvas.getBoundingClientRect();
    scratchAt(e.clientX - r.left, e.clientY - r.top);
  },
  onUp: endScratchStroke,
  onCancel: endScratchStroke,
});
document.getElementById("scratchReset").addEventListener("click", () => {
  resetScratch();
  sfx(playWhoosh, 0.75);
  if (navigator.vibrate) navigator.vibrate(8);
});

/* —— Paper plane —— */
const planeText = document.getElementById("planeText");
const planeSky = document.getElementById("planeSky");
const planeQueueEl = document.getElementById("planeQueue");
const planeStat = document.getElementById("planeStat");
const planeQueue = [];
let planeBusy = false;
let planeAuto = false;
let planeDone = 0;
const PLANE_FLIGHT_MS = 6400;
/** Auto / next-launch cadence — slightly before landing so sky can hold two gliding planes */
const PLANE_CYCLE_MS = 4200;

function renderPlaneQueue() {
  planeStat.textContent = planeQueue.length
    ? `待飞 ${planeQueue.length} 条 · 已飞 ${planeDone}`
    : planeDone
      ? `清单空了 · 已飞 ${planeDone}`
      : "清单 0 条 · 先写几条加进来";
  planeQueueEl.innerHTML = planeQueue
    .map(
      (t, i) => `<li class="vent-queue-item">
      <span class="vent-queue-text">${escapeHtml(t)}</span>
      <button type="button" class="btn btn-ghost vent-queue-go" data-i="${i}" ${
        planeBusy || planeAuto ? "disabled" : ""
      }>飞这条</button>
    </li>`
    )
    .join("");
}

function addPlaneItem() {
  const text = planeText.value.trim();
  if (!text) return planeText.focus();
  if (planeQueue.length >= 30) return;
  planeQueue.push(text);
  planeText.value = "";
  renderPlaneQueue();
  planeText.focus();
}

const PLANE_PATHS = ["arc", "climb", "dive", "wave", "swoop", "dart", "bob"];

function spawnPlaneEl(text, opts = {}) {
  const plane = document.createElement("div");
  const path = opts.path || PLANE_PATHS[(Math.random() * PLANE_PATHS.length) | 0];
  const dur = opts.dur ?? 4.6 + Math.random() * 2.8;
  const glide = opts.glide ?? -(12 + Math.random() * 64);
  const dip = opts.dip ?? 18 + Math.random() * 48;
  const bank = opts.bank ?? 3 + Math.random() * 14;
  plane.className = `paper-plane is-flying path-${path}`;
  plane.style.setProperty("--fly-dur", `${dur.toFixed(2)}s`);
  plane.style.setProperty("--glide-y", `${glide}px`);
  plane.style.setProperty("--dip-y", `${dip}px`);
  plane.style.setProperty("--bank", `${bank}deg`);
  plane.style.setProperty("--wiggle", `${(6 + Math.random() * 10).toFixed(1)}deg`);
  plane.style.top = opts.top ?? `${18 + Math.random() * 50}%`;
  if (opts.delay) plane.style.animationDelay = `${opts.delay}s`;
  const gid = `p${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;
  // Nose points RIGHT (+x) — same way the plane travels
  plane.innerHTML = `
      <span class="plane-tag">${escapeHtml(String(text).slice(0, 28))}</span>
      <svg class="paper-plane-svg" viewBox="0 0 140 72" aria-hidden="true">
        <defs>
          <linearGradient id="wl-${gid}" x1="1" y1="0" x2="0.1" y2="1">
            <stop offset="0%" stop-color="#fffaf2"/>
            <stop offset="40%" stop-color="#efe7da"/>
            <stop offset="100%" stop-color="#cfc4b2"/>
          </linearGradient>
          <linearGradient id="wr-${gid}" x1="1" y1="1" x2="0.15" y2="0">
            <stop offset="0%" stop-color="#c4b9a8"/>
            <stop offset="45%" stop-color="#e2d8ca"/>
            <stop offset="100%" stop-color="#a99e8c"/>
          </linearGradient>
          <linearGradient id="nose-${gid}" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stop-color="#f5eee4"/>
            <stop offset="100%" stop-color="#d2c7b6"/>
          </linearGradient>
        </defs>
        <path d="M134 36 L22 58 L62 36 L14 36 Z" fill="url(#wr-${gid})"/>
        <path d="M134 36 L22 14 L62 36 L14 36 Z" fill="url(#wl-${gid})"/>
        <path d="M62 36 L14 36 L22 14 Z" fill="#e8e0d4" opacity="0.55"/>
        <path d="M62 36 L14 36 L22 58 Z" fill="#b5aa99" opacity="0.55"/>
        <path d="M134 36 L98 31 L98 41 Z" fill="url(#nose-${gid})"/>
        <path d="M134 36 L14 36" stroke="#8f8678" stroke-width="1.4" fill="none" opacity="0.65"/>
        <path d="M106 33.5 L30 20" stroke="#bbb1a2" stroke-width="0.9" fill="none" opacity="0.55"/>
        <path d="M106 38.5 L30 52" stroke="#9a9082" stroke-width="0.9" fill="none" opacity="0.5"/>
      </svg>`;
  planeSky.appendChild(plane);
  const flightMs = Math.round(dur * 1000) + Math.round((opts.delay || 0) * 1000);
  plane.addEventListener("animationend", () => plane.classList.remove("is-flying"), { once: true });
  setTimeout(() => plane.remove(), flightMs + 100);
  return flightMs;
}

function playPlaneAnim(text) {
  return new Promise((resolve) => {
    const flightMs = spawnPlaneEl(text);
    sfx(playPlane, 0.85 + Math.random() * 0.3);
    setTimeout(() => resolve(), Math.min(PLANE_CYCLE_MS, Math.max(2200, flightMs - 900)));
  });
}

async function planeOne(index = 0) {
  if (planeBusy || !planeQueue.length) return;
  if (index < 0 || index >= planeQueue.length) index = 0;
  planeBusy = true;
  renderPlaneQueue();
  const [text] = planeQueue.splice(index, 1);
  renderPlaneQueue();
  await playPlaneAnim(text);
  planeDone += 1;
  planeBusy = false;
  renderPlaneQueue();
  if (planeAuto) {
    if (planeQueue.length) planeOne(0);
    else planeAuto = false;
  }
}

function playPlaneBundleAnim(items) {
  return new Promise((resolve) => {
    const n = items.length;
    planeQueueEl.classList.add("is-flushing");
    planeSky.classList.add("is-swarm");
    let maxFlight = 0;
    items.forEach((text, i) => {
      const delay = i * 0.12;
      const top = `${10 + ((i * 17 + Math.random() * 12) % 62)}%`;
      const flightMs = spawnPlaneEl(text, {
        delay,
        top,
        path: PLANE_PATHS[i % PLANE_PATHS.length],
        dur: 4.2 + Math.random() * 2.2,
      });
      maxFlight = Math.max(maxFlight, flightMs);
      if (i % 3 === 0) sfx(playPlane, 0.75 + Math.random() * 0.3);
    });
    if (n && n % 3 !== 1) sfx(playPlane, 0.95 + Math.random() * 0.2);
    setTimeout(() => {
      planeQueueEl.classList.remove("is-flushing");
      planeSky.classList.remove("is-swarm");
      resolve();
    }, Math.min(5200, Math.max(2800, maxFlight * 0.55)));
  });
}

async function planeBundle() {
  if (planeBusy) return;
  if (!planeQueue.length && planeText.value.trim()) addPlaneItem();
  if (!planeQueue.length) return planeText.focus();
  planeAuto = false;
  planeBusy = true;
  const items = planeQueue.splice(0, planeQueue.length);
  const n = items.length;
  renderPlaneQueue();
  await playPlaneBundleAnim(items);
  planeDone += n;
  planeBusy = false;
  renderPlaneQueue();
}

document.getElementById("planeAdd").addEventListener("click", addPlaneItem);
document.getElementById("planeNext").addEventListener("click", () => {
  planeAuto = false;
  if (!planeQueue.length) {
    addPlaneItem();
    if (planeQueue.length) planeOne(0);
    return;
  }
  planeOne(0);
});
document.getElementById("planeBundle").addEventListener("click", planeBundle);
document.getElementById("planeAll").addEventListener("click", () => {
  if (!planeQueue.length && planeText.value.trim()) addPlaneItem();
  if (!planeQueue.length) return planeText.focus();
  planeAuto = true;
  if (!planeBusy) planeOne(0);
});
document.getElementById("planeClear").addEventListener("click", () => {
  if (planeBusy) return;
  planeAuto = false;
  planeQueue.length = 0;
  renderPlaneQueue();
});
planeQueueEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-i]");
  if (!btn || planeBusy) return;
  planeAuto = false;
  planeOne(Number(btn.dataset.i));
});
planeText.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addPlaneItem();
  }
});
renderPlaneQueue();

/* —— Switches —— */
const switchWall = document.getElementById("switchWall");
const switchHint = document.getElementById("switchHint");
const SWITCH_KINDS = ["toggle", "rocker", "push", "flip"];
const SWITCH_COLORS = [
  [201, 166, 107], // gold
  [111, 158, 154], // teal
  [224, 122, 74], // coral
  [122, 159, 196], // steel blue
  [196, 132, 168], // mauve
  [140, 176, 120], // moss
];
const SWITCH_LABELS = [
  "PWR", "AUX", "FAN", "LED", "AMP", "REC",
  "MIC", "OUT", "IN", "FX", "EQ", "GATE",
  "A", "B", "C", "D", "1", "2", "3", "4", "5", "6", "7", "8",
];
let switchCascadeTimer = 0;

function switchHueCss(rgb) {
  return rgb.join(", ");
}

function pulseSwitch(sw) {
  sw.classList.remove("is-press", "is-ripple");
  void sw.offsetWidth;
  sw.classList.add("is-press", "is-ripple");
  window.setTimeout(() => sw.classList.remove("is-press"), 160);
  window.setTimeout(() => sw.classList.remove("is-ripple"), 480);
}

function setSwitchState(sw, on, { sound = true, pulse = true } = {}) {
  sw.classList.toggle("is-on", on);
  sw.setAttribute("aria-pressed", String(on));
  if (pulse) pulseSwitch(sw);
  if (sound) sfx(playClick, 0.82 + Math.random() * 0.4);
}

function updateSwitchHint() {
  if (!switchHint) return;
  const all = [...switchWall.querySelectorAll(".wall-switch")];
  const onCount = all.filter((sw) => sw.classList.contains("is-on")).length;
  if (onCount === 0) switchHint.textContent = "全灭 · 扳一下点亮";
  else if (onCount === all.length) switchHint.textContent = "全亮 · 掌控感拉满";
  else switchHint.textContent = `亮着 ${onCount}/${all.length} · 乱按也行`;
}

function buildSwitches() {
  switchWall.innerHTML = "";
  const count = 24;
  for (let i = 0; i < count; i++) {
    const kind = SWITCH_KINDS[i % SWITCH_KINDS.length];
    const color = SWITCH_COLORS[i % SWITCH_COLORS.length];
    const label = SWITCH_LABELS[i % SWITCH_LABELS.length];
    const sw = document.createElement("button");
    sw.type = "button";
    sw.className = `wall-switch wall-switch--${kind}`;
    sw.style.setProperty("--sw-hue", switchHueCss(color));
    sw.dataset.kind = kind;
    sw.setAttribute("aria-pressed", "false");
    sw.setAttribute("aria-label", `${label} 开关`);
    sw.innerHTML = `
      <span class="wall-switch__led" aria-hidden="true"></span>
      <span class="wall-switch__body"><span class="wall-switch__knob" aria-hidden="true"></span></span>
      <span class="wall-switch__label">${label}</span>
    `;
    sw.addEventListener("click", () => {
      const on = !sw.classList.contains("is-on");
      setSwitchState(sw, on);
      updateSwitchHint();
    });
    switchWall.appendChild(sw);
  }
  updateSwitchHint();
}

function cascadeSwitches(states, { soundEvery = 3 } = {}) {
  window.clearTimeout(switchCascadeTimer);
  const list = [...switchWall.querySelectorAll(".wall-switch")];
  let i = 0;
  const step = () => {
    if (i >= list.length) {
      updateSwitchHint();
      return;
    }
    const sw = list[i];
    const on = typeof states === "function" ? states(sw, i) : states;
    setSwitchState(sw, on, { sound: i % soundEvery === 0, pulse: true });
    i += 1;
    switchCascadeTimer = window.setTimeout(step, 28);
  };
  step();
}

function setAllSwitches(on) {
  cascadeSwitches(on, { soundEvery: 4 });
}

function shuffleSwitches() {
  cascadeSwitches(() => Math.random() > 0.45, { soundEvery: 3 });
}

document.getElementById("switchAllOn").addEventListener("click", () => setAllSwitches(true));
document.getElementById("switchAllOff").addEventListener("click", () => setAllSwitches(false));
document.getElementById("switchShuffle").addEventListener("click", shuffleSwitches);

/* —— Tiles / 消消形 —— */
const tileBoard = document.getElementById("tileBoard");
const tileFx = document.getElementById("tileFx");
const tilesComboEl = document.getElementById("tilesCombo");
const tilesHintEl = document.getElementById("tilesHint");
const tilesPackLabelEl = document.getElementById("tilesPackLabel");
const TILE_COLS = 8;
const TILE_ROWS = 7;

const TILE_PACKS = [
  {
    id: "mood",
    name: "情绪形",
    kinds: [
      { id: "pebble", label: "暖石", fleck: "blob", fill: "#c9a66b", glow: "rgba(201,166,107,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M11 18c1.5-7 8-10 14-7 5 2.5 8 9 5 14-3 6-11 7-16 3-4-3.5-5-7-3-10z" fill="currentColor"/><ellipse cx="16" cy="15" rx="3.2" ry="2" fill="#fff" opacity=".28"/></svg>` },
      { id: "drop", label: "水滴", fleck: "drop", fill: "#6f9e9a", glow: "rgba(111,158,154,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 6c1.2 4.5 10 12.5 10 19a10 10 0 1 1-20 0c0-6.5 8.8-14.5 10-19z" fill="currentColor"/><ellipse cx="16.5" cy="22" rx="2.4" ry="3.2" fill="#fff" opacity=".28"/></svg>` },
      { id: "flame", label: "火尖", fleck: "flame", fill: "#e07a4a", glow: "rgba(224,122,74,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5c2 5-3 8-1 13 1.2 3 5 4 5 9a8 8 0 1 1-15.5-2.8C10 20 14 18 15 13c1-4-1-6 5-8z" fill="currentColor"/><path d="M19 22c.8 1.6-.6 2.6.2 4.2a3.2 3.2 0 1 1-5-2.4c.6-1.2 1.8-1.8 2.6-3.5.8 1.4 1.6 1.5 2.2 1.7z" fill="#fff" opacity=".22"/></svg>` },
      { id: "crystal", label: "棱晶", fleck: "diamond", fill: "#7a9fc4", glow: "rgba(122,159,196,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 34 20 20 36 6 20Z" fill="currentColor"/><path d="M20 4 27 20 20 36 13 20Z" fill="#fff" opacity=".16"/><path d="M12 16h16" stroke="#fff" stroke-width="1.4" opacity=".28"/></svg>` },
      { id: "petal", label: "花瓣", fleck: "petal", fill: "#d4849a", glow: "rgba(212,132,154,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 6c7 2 12 8 11 15-1 8-8 13-14 12-7-1-11-8-10-15C8 10 14 5 20 6z" fill="currentColor"/><path d="M20 10c-1.5 6-.5 14 2 20" fill="none" stroke="#fff" stroke-width="1.5" opacity=".28" stroke-linecap="round"/><ellipse cx="15" cy="16" rx="2.6" ry="1.8" fill="#fff" opacity=".26"/></svg>` },
      { id: "cloud", label: "闷云", fleck: "blob", fill: "#9aa3b8", glow: "rgba(154,163,184,.5)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M12 24c-3.2 0-5.5-2.2-5.5-5S9.2 14 12 14c.6-3.2 3.4-5.5 6.8-5.5 3.2 0 5.9 2 6.8 4.8 3 .2 5.4 2.6 5.4 5.6 0 3.1-2.6 5.6-5.8 5.6H12z" fill="currentColor"/><ellipse cx="14" cy="18" rx="2.4" ry="1.5" fill="#fff" opacity=".22"/></svg>` },
    ],
  },
  {
    id: "geo",
    name: "几何形",
    kinds: [
      { id: "circle", label: "圆", fleck: "blob", fill: "#6f9e9a", glow: "rgba(111,158,154,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="13" fill="currentColor"/><circle cx="15" cy="15" r="3.2" fill="#fff" opacity=".28"/></svg>` },
      { id: "square", label: "方", fleck: "square", fill: "#c9a66b", glow: "rgba(201,166,107,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><rect x="8" y="8" width="24" height="24" rx="3" fill="currentColor"/><path d="M11 12h8" stroke="#fff" stroke-width="2" opacity=".28" stroke-linecap="round"/></svg>` },
      { id: "triangle", label: "三角", fleck: "flame", fill: "#e07a4a", glow: "rgba(224,122,74,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 6 34 32H6Z" fill="currentColor"/><path d="M20 12 28 28H12Z" fill="#fff" opacity=".12"/></svg>` },
      { id: "hex", label: "六边", fleck: "hex", fill: "#7a9fc4", glow: "rgba(122,159,196,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5 33 12.5v15L20 35 7 27.5v-15Z" fill="currentColor"/><path d="M20 10 28 14.5v11L20 30 12 25.5v-11Z" fill="#fff" opacity=".12"/></svg>` },
      { id: "diamond", label: "菱", fleck: "diamond", fill: "#d4849a", glow: "rgba(212,132,154,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 34 20 20 36 6 20Z" fill="currentColor"/><path d="M20 10 28 20 20 30 12 20Z" fill="#fff" opacity=".14"/></svg>` },
      { id: "star", label: "星", fleck: "star", fill: "#e0b45a", glow: "rgba(224,180,90,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5l3.4 9.8H34l-8.2 6 3.2 9.8L20 25.2 11 30.6l3.2-9.8L6 14.8h10.6z" fill="currentColor"/><circle cx="20" cy="18" r="2.2" fill="#fff" opacity=".25"/></svg>` },
    ],
  },
  {
    id: "nature",
    name: "自然形",
    kinds: [
      { id: "leaf", label: "叶", fleck: "petal", fill: "#6f9e7a", glow: "rgba(111,158,122,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5c10 4 14 14 12 22-2 8-10 10-12 10S10 35 8 27C6 19 10 9 20 5z" fill="currentColor"/><path d="M20 10c-1 8 0 16 2 22" fill="none" stroke="#fff" stroke-width="1.5" opacity=".3" stroke-linecap="round"/></svg>` },
      { id: "moon", label: "月", fleck: "blob", fill: "#c9b07a", glow: "rgba(201,176,122,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M24 7a13 13 0 1 0 8 22 11 11 0 1 1-8-22z" fill="currentColor"/><circle cx="27" cy="14" r="1.6" fill="#fff" opacity=".28"/></svg>` },
      { id: "wave", label: "浪", fleck: "wave", fill: "#6a9ec4", glow: "rgba(106,158,196,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M6 22c4-6 8-6 12 0s8 6 12 0v8c-4 6-8 6-12 0s-8-6-12 0z" fill="currentColor"/><path d="M8 18c3.5-4.5 7-4.5 10.5 0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".28" stroke-linecap="round"/></svg>` },
      { id: "seed", label: "籽", fleck: "drop", fill: "#b8845a", glow: "rgba(184,132,90,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="21" rx="9" ry="13" fill="currentColor" transform="rotate(-18 20 21)"/><ellipse cx="17" cy="16" rx="2.4" ry="3.2" fill="#fff" opacity=".25" transform="rotate(-18 17 16)"/></svg>` },
      { id: "berry", label: "莓", fleck: "blob", fill: "#c45a72", glow: "rgba(196,90,114,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="22" r="11" fill="currentColor"/><circle cx="15" cy="18" r="1.4" fill="#fff" opacity=".35"/><circle cx="22" cy="16" r="1.1" fill="#fff" opacity=".28"/><circle cx="25" cy="22" r="1.2" fill="#fff" opacity=".22"/><path d="M17 11c1.5-3 4.5-3 6 0" fill="none" stroke="#6f9e7a" stroke-width="2" stroke-linecap="round"/></svg>` },
      { id: "pine", label: "杉", fleck: "flame", fill: "#5a8a72", glow: "rgba(90,138,114,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 30 16H10ZM20 12 32 26H8ZM20 20 33 34H7Z" fill="currentColor"/><rect x="18.2" y="32" width="3.6" height="5" rx="1" fill="#8a6a40"/></svg>` },
    ],
  },
  {
    id: "mark",
    name: "符号形",
    kinds: [
      { id: "heart", label: "心", fleck: "petal", fill: "#d4849a", glow: "rgba(212,132,154,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 34S8 24 8 15.5C8 11 11.5 8 15.5 8c2.4 0 4.5 1.2 4.5 1.2S22.1 8 24.5 8C28.5 8 32 11 32 15.5 32 24 20 34 20 34z" fill="currentColor"/><ellipse cx="14.5" cy="14" rx="2.2" ry="1.5" fill="#fff" opacity=".28"/></svg>` },
      { id: "bolt", label: "闪", fleck: "flame", fill: "#e0b45a", glow: "rgba(224,180,90,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M22 4 12 22h8l-2 14 14-20h-8z" fill="currentColor"/><path d="M20 10 15 20h5" fill="none" stroke="#fff" stroke-width="1.4" opacity=".28"/></svg>` },
      { id: "ring", label: "环", fleck: "ring", fill: "#7a9fc4", glow: "rgba(122,159,196,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="14" cy="14" r="2" fill="#fff" opacity=".28"/></svg>` },
      { id: "spiral", label: "旋", fleck: "blob", fill: "#9a7ab8", glow: "rgba(154,122,184,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 8a12 12 0 1 1-8.5 3.5" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><path d="M20 14a6 6 0 1 1-4.2 1.8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="20" cy="20" r="2.2" fill="currentColor"/></svg>` },
      { id: "plus", label: "加", fleck: "square", fill: "#6f9e9a", glow: "rgba(111,158,154,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><rect x="16" y="7" width="8" height="26" rx="2.5" fill="currentColor"/><rect x="7" y="16" width="26" height="8" rx="2.5" fill="currentColor"/><rect x="17.5" y="9" width="3" height="6" rx="1" fill="#fff" opacity=".25"/></svg>` },
      { id: "arrow", label: "箭", fleck: "flame", fill: "#e07a4a", glow: "rgba(224,122,74,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5 32 20H24v15h-8V20H8z" fill="currentColor"/><path d="M20 10 27 18h-4" fill="none" stroke="#fff" stroke-width="1.5" opacity=".28"/></svg>` },
    ],
  },
  {
    id: "craft",
    name: "器物形",
    kinds: [
      { id: "fish", label: "鱼", fleck: "petal", fill: "#6a9ec4", glow: "rgba(106,158,196,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="18" cy="20" rx="12" ry="8" fill="currentColor"/><path d="M30 20 36 12v16z" fill="currentColor"/><circle cx="12" cy="18" r="1.6" fill="#1a1420"/><path d="M16 16c3 1 5 1 8 0" fill="none" stroke="#fff" stroke-width="1.3" opacity=".3"/></svg>` },
      { id: "bean", label: "豆", fleck: "drop", fill: "#8a6a40", glow: "rgba(138,106,64,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="20" rx="10" ry="14" fill="currentColor" transform="rotate(-12 20 20)"/><path d="M18 10c1 8 1 14-1 20" fill="none" stroke="#fff" stroke-width="1.4" opacity=".25"/><ellipse cx="16" cy="14" rx="2.2" ry="2.8" fill="#fff" opacity=".22" transform="rotate(-12 16 14)"/></svg>` },
      { id: "keyhole", label: "钥孔", fleck: "drop", fill: "#c9a66b", glow: "rgba(201,166,107,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="15" r="8" fill="currentColor"/><path d="M15 18 12 34h16l-3-16z" fill="currentColor"/><circle cx="20" cy="15" r="3.2" fill="#0c121c"/><rect x="18.4" y="16" width="3.2" height="10" rx="1" fill="#0c121c"/></svg>` },
      { id: "stamp", label: "印", fleck: "square", fill: "#c45a5a", glow: "rgba(196,90,90,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><rect x="9" y="9" width="22" height="22" rx="2" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M15 15h10v10H15z" fill="currentColor"/><path d="M17 18h6M17 22h4" stroke="#fff" stroke-width="1.4" opacity=".35" stroke-linecap="round"/></svg>` },
      { id: "bookmark", label: "签", fleck: "flame", fill: "#9a7ab8", glow: "rgba(154,122,184,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M12 5h16v30l-8-6-8 6z" fill="currentColor"/><path d="M15 9h10" stroke="#fff" stroke-width="1.6" opacity=".3" stroke-linecap="round"/></svg>` },
      { id: "bell", label: "铃", fleck: "blob", fill: "#e0b45a", glow: "rgba(224,180,90,.55)",
        svg: `<svg class="tile-glyph" viewBox="0 0 40 40" aria-hidden="true"><path d="M12 18c0-6 3.5-10 8-10s8 4 8 10c0 6 2 8 2 8H10s2-2 2-8z" fill="currentColor"/><circle cx="20" cy="8" r="2.2" fill="currentColor"/><rect x="16" y="32" width="8" height="3" rx="1.5" fill="currentColor"/><ellipse cx="16" cy="16" rx="2" ry="2.6" fill="#fff" opacity=".25"/></svg>` },
    ],
  },
];

let tilePackIndex = 0;
let tileGrid = [];
let tileBusy = false;
let tileCombo = 0;
let tileComboTimer = 0;
const reduceTileMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

function currentTilePack() {
  return TILE_PACKS[tilePackIndex] || TILE_PACKS[0];
}

function currentTileKinds() {
  return currentTilePack().kinds;
}

function kindById(id) {
  return currentTileKinds().find((k) => k.id === id) || currentTileKinds()[0];
}

function tileHintText() {
  return `横/竖 ≥3 相同可消：${currentTileKinds().map((k) => k.label).join(" · ")}`;
}

function syncTilePackUi() {
  const pack = currentTilePack();
  if (tilesPackLabelEl) tilesPackLabelEl.textContent = pack.name;
  if (tilesHintEl) {
    clearTimeout(tilesHintEl._resetTimer);
    tilesHintEl.textContent = tileHintText();
  }
  if (tileBoard) tileBoard.dataset.pack = pack.id;
}

function pickTileKind() {
  const kinds = currentTileKinds();
  return kinds[(Math.random() * kinds.length) | 0];
}

function tileKindLive(cell, kindId) {
  return Boolean(cell && !cell.classList.contains("is-gone") && cell.dataset.kind === kindId);
}

/** Refill helper: avoid accidental 3-runs while falling; board is repaired afterward if stuck. */
function pickTileKindSafe(x, y) {
  const kinds = currentTileKinds();
  const order = kinds.slice();
  for (let i = order.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [order[i], order[j]] = [order[j], order[i]];
  }
  for (const kind of order) {
    if (tileKindLive(tileAt(x - 1, y), kind.id) && tileKindLive(tileAt(x - 2, y), kind.id)) continue;
    if (tileKindLive(tileAt(x, y - 1), kind.id) && tileKindLive(tileAt(x, y - 2), kind.id)) continue;
    if (tileKindLive(tileAt(x, y + 1), kind.id) && tileKindLive(tileAt(x, y + 2), kind.id)) continue;
    return kind;
  }
  return order[0] || kinds[0];
}

function forceSeedTileMatch() {
  const kinds = currentTileKinds();
  if (!kinds.length) return;
  const kind = kinds[(Math.random() * kinds.length) | 0];
  const y = 2 + ((Math.random() * (TILE_ROWS - 3)) | 0);
  const x = 1 + ((Math.random() * (TILE_COLS - 3)) | 0);
  for (let i = 0; i < 3; i++) {
    const cell = tileAt(x + i, y);
    if (cell && !cell.classList.contains("is-gone")) paintTile(cell, kind);
  }
}

/** Keep at least one ≥3 line so click-to-clear never deadlocks. */
function ensureTileMoves() {
  if (findAllLineMatches().length >= 3) return;
  for (let attempt = 0; attempt < 20; attempt++) {
    for (let y = 0; y < TILE_ROWS; y++) {
      for (let x = 0; x < TILE_COLS; x++) {
        const cell = tileAt(x, y);
        if (cell && !cell.classList.contains("is-gone")) paintTile(cell, pickTileKind());
      }
    }
    if (findAllLineMatches().length >= 3) {
      if (tilesHintEl) {
        clearTimeout(tilesHintEl._resetTimer);
        tilesHintEl.textContent = attempt === 0 ? tileHintText() : "已重新打乱 · 点横/竖 ≥3 相同";
        tilesHintEl._resetTimer = setTimeout(() => {
          tilesHintEl.textContent = tileHintText();
        }, 1600);
      }
      return;
    }
  }
  forceSeedTileMatch();
}

function tileAt(x, y) {
  if (x < 0 || y < 0 || x >= TILE_COLS || y >= TILE_ROWS) return null;
  return tileGrid[y * TILE_COLS + x] || null;
}

function tileRun(sx, sy, dx, dy, kind) {
  const cells = [];
  let x = sx + dx;
  let y = sy + dy;
  while (true) {
    const cell = tileAt(x, y);
    if (!cell || cell.classList.contains("is-gone") || cell.dataset.kind !== kind) break;
    cells.push(cell);
    x += dx;
    y += dy;
  }
  return cells;
}

function lineMatchesAt(sx, sy) {
  const start = tileAt(sx, sy);
  if (!start || start.classList.contains("is-gone")) return [];
  const kind = start.dataset.kind;
  const horiz = [...tileRun(sx, sy, -1, 0, kind).reverse(), start, ...tileRun(sx, sy, 1, 0, kind)];
  const vert = [...tileRun(sx, sy, 0, -1, kind).reverse(), start, ...tileRun(sx, sy, 0, 1, kind)];
  const matched = new Set();
  if (horiz.length >= 3) horiz.forEach((c) => matched.add(c));
  if (vert.length >= 3) vert.forEach((c) => matched.add(c));
  return [...matched];
}

function findAllLineMatches() {
  const matched = new Set();
  for (let y = 0; y < TILE_ROWS; y++) {
    let x = 0;
    while (x < TILE_COLS) {
      const cell = tileAt(x, y);
      if (!cell || cell.classList.contains("is-gone")) {
        x += 1;
        continue;
      }
      const kind = cell.dataset.kind;
      let len = 1;
      while (x + len < TILE_COLS) {
        const next = tileAt(x + len, y);
        if (!next || next.classList.contains("is-gone") || next.dataset.kind !== kind) break;
        len += 1;
      }
      if (len >= 3) {
        for (let i = 0; i < len; i++) matched.add(tileAt(x + i, y));
      }
      x += len;
    }
  }
  for (let x = 0; x < TILE_COLS; x++) {
    let y = 0;
    while (y < TILE_ROWS) {
      const cell = tileAt(x, y);
      if (!cell || cell.classList.contains("is-gone")) {
        y += 1;
        continue;
      }
      const kind = cell.dataset.kind;
      let len = 1;
      while (y + len < TILE_ROWS) {
        const next = tileAt(x, y + len);
        if (!next || next.classList.contains("is-gone") || next.dataset.kind !== kind) break;
        len += 1;
      }
      if (len >= 3) {
        for (let i = 0; i < len; i++) matched.add(tileAt(x, y + i));
      }
      y += len;
    }
  }
  return [...matched];
}

function paintTile(cell, kind) {
  cell.dataset.kind = kind.id;
  cell.dataset.fleck = kind.fleck || "blob";
  cell.className = `tile tile-fleckstyle--${kind.fleck || "blob"}`;
  cell.style.setProperty("--tile-fill", kind.fill);
  cell.style.setProperty("--tile-glow", kind.glow);
  cell.setAttribute("aria-label", kind.label);
  cell.innerHTML = kind.svg;
}

function makeTile(x, y, kind = pickTileKind()) {
  const cell = document.createElement("button");
  cell.type = "button";
  cell.dataset.x = String(x);
  cell.dataset.y = String(y);
  paintTile(cell, kind);
  cell.addEventListener("click", () => {
    const cx = Number(cell.dataset.x);
    const cy = Number(cell.dataset.y);
    clearTileGroup(cx, cy);
  });
  return cell;
}

function nudgeTile(cell) {
  if (!cell) return;
  cell.classList.remove("is-nudge");
  void cell.offsetWidth;
  cell.classList.add("is-nudge");
  setTimeout(() => cell.classList.remove("is-nudge"), 280);
  sfx(playClick, 0.55 + Math.random() * 0.12);
}

function settleTile(cell, kind, { fallRows = 0 } = {}) {
  const needsPaint = cell.classList.contains("is-gone") || cell.dataset.kind !== kind.id;
  if (needsPaint) paintTile(cell, kind);
  cell.classList.remove("is-gone", "is-popping");
  if (fallRows > 0 && !reduceTileMotion) {
    cell.classList.add("is-falling");
    cell.style.setProperty("--fall-from", `${-fallRows * 100}%`);
  } else {
    cell.classList.remove("is-falling");
    cell.style.removeProperty("--fall-from");
  }
}

function buildTiles() {
  if (!tileBoard) return;
  tileBusy = false;
  tileCombo = 0;
  if (tilesComboEl) {
    tilesComboEl.hidden = true;
    tilesComboEl.classList.remove("is-hot");
  }
  if (tileFx) tileFx.innerHTML = "";
  syncTilePackUi();
  tileBoard.innerHTML = "";
  tileBoard.style.gridTemplateColumns = `repeat(${TILE_COLS}, 1fr)`;
  tileGrid = [];
  for (let y = 0; y < TILE_ROWS; y++) {
    for (let x = 0; x < TILE_COLS; x++) {
      const cell = makeTile(x, y);
      tileBoard.appendChild(cell);
      tileGrid.push(cell);
    }
  }
  // Random fill can rarely miss ≥3 runs — guarantee at least one clickable group
  ensureTileMoves();
}

function cycleTilePack() {
  if (tileBusy) return;
  tilePackIndex = (tilePackIndex + 1) % TILE_PACKS.length;
  buildTiles();
  sfx(playClick, 1 + Math.random() * 0.15);
}

function bumpTileCombo(n) {
  if (!tilesComboEl) return;
  tileCombo = n >= 5 ? tileCombo + 1 : 0;
  if (tileCombo < 2) {
    tilesComboEl.hidden = true;
    tilesComboEl.classList.remove("is-hot");
    return;
  }
  tilesComboEl.hidden = false;
  tilesComboEl.textContent =
    tileCombo >= 6 ? `连消 ×${tileCombo}！` : tileCombo >= 4 ? `爽消 ×${tileCombo}` : `连消 ×${tileCombo}`;
  tilesComboEl.classList.toggle("is-hot", tileCombo >= 4);
  clearTimeout(tileComboTimer);
  tileComboTimer = setTimeout(() => {
    tileCombo = 0;
    tilesComboEl.hidden = true;
    tilesComboEl.classList.remove("is-hot");
  }, 1600);
}

function spawnTileBurst(cells) {
  if (!tileFx || reduceTileMotion || !cells.length) return;
  const tray = tileFx.parentElement?.getBoundingClientRect();
  if (!tray) return;
  cells.forEach((cell, i) => {
    const rect = cell.getBoundingClientRect();
    const cx = rect.left - tray.left + rect.width / 2;
    const cy = rect.top - tray.top + rect.height / 2;
    const fleck = cell.dataset.fleck || "blob";
    const fill = getComputedStyle(cell).getPropertyValue("--tile-fill").trim() || "#c9a66b";
    const flecks = 3 + (i % 3);
    for (let n = 0; n < flecks; n++) {
      const bit = document.createElement("span");
      bit.className = `tile-fleck tile-fleck--${fleck}`;
      bit.style.setProperty("--tile-fill", fill);
      const ang = (Math.PI * 2 * n) / flecks + Math.random() * 0.6;
      const dist = 18 + Math.random() * 28;
      bit.style.left = `${cx}px`;
      bit.style.top = `${cy}px`;
      bit.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
      bit.style.setProperty("--dy", `${Math.sin(ang) * dist - 8}px`);
      bit.style.setProperty("--rot", `${(Math.random() * 80 - 40).toFixed(0)}deg`);
      tileFx.appendChild(bit);
      setTimeout(() => bit.remove(), 480);
    }
  });
}

function popTileTargets(targets, { chain = false } = {}) {
  if (!targets.length) {
    tileBusy = false;
    return;
  }
  tileBusy = true;
  const kind = targets[0]?.dataset.kind;
  targets.forEach((c) => c.classList.add("is-popping"));
  spawnTileBurst(targets);
  bumpTileCombo(targets.length);
  sfx(playTile, 0.75 + Math.min(0.45, targets.length * 0.04) + Math.random() * 0.18);
  if (tilesHintEl && targets.length >= 5) {
    const label = kindById(kind)?.label || "";
    tilesHintEl.textContent = chain
      ? `落下连消 ${targets.length} 块${label}`
      : `消掉 ${targets.length} 块${label}`;
    clearTimeout(tilesHintEl._resetTimer);
    tilesHintEl._resetTimer = setTimeout(() => {
      tilesHintEl.textContent = tileHintText();
    }, 1800);
  }
  setTimeout(() => {
    targets.forEach((c) => {
      c.classList.remove("is-popping");
      c.classList.add("is-gone");
    });
    cascadeTiles();
  }, reduceTileMotion ? 40 : 220);
}

function clearTileGroup(sx, sy) {
  if (tileBusy) return;
  const start = tileAt(sx, sy);
  if (!start || start.classList.contains("is-gone")) return;
  const targets = lineMatchesAt(sx, sy);
  if (targets.length < 3) {
    nudgeTile(start);
    if (tilesHintEl) {
      clearTimeout(tilesHintEl._resetTimer);
      tilesHintEl.textContent = "横或竖至少 3 个相同才能消";
      tilesHintEl._resetTimer = setTimeout(() => {
        tilesHintEl.textContent = tileHintText();
      }, 1400);
    }
    return;
  }
  popTileTargets(targets);
}

function cascadeTiles() {
  let maxFall = 0;
  for (let x = 0; x < TILE_COLS; x++) {
    const survivors = [];
    for (let y = TILE_ROWS - 1; y >= 0; y--) {
      const cell = tileAt(x, y);
      if (cell && !cell.classList.contains("is-gone")) {
        survivors.push({ kindId: cell.dataset.kind, fromY: y });
      }
    }
    let write = TILE_ROWS - 1;
    for (const { kindId, fromY } of survivors) {
      const cell = tileAt(x, write);
      const fallRows = write - fromY;
      maxFall = Math.max(maxFall, fallRows);
      settleTile(cell, kindById(kindId), { fallRows });
      if (fallRows > 0 && !reduceTileMotion) {
        cell.style.setProperty("--fall-delay", `${(x * 0.012).toFixed(3)}s`);
      }
      write -= 1;
    }
    let spawn = 0;
    while (write >= 0) {
      const cell = tileAt(x, write);
      spawn += 1;
      const fallRows = write + spawn;
      maxFall = Math.max(maxFall, fallRows);
      settleTile(cell, pickTileKindSafe(x, write), { fallRows });
      if (!reduceTileMotion) {
        cell.style.setProperty("--fall-delay", `${(x * 0.012 + spawn * 0.02).toFixed(3)}s`);
      }
      write -= 1;
    }
  }
  const wait = reduceTileMotion ? 40 : Math.min(420, 180 + maxFall * 35);
  setTimeout(() => {
    tileGrid.forEach((c) => {
      c.classList.remove("is-falling");
      c.style.removeProperty("--fall-from");
      c.style.removeProperty("--fall-delay");
    });
    const chained = findAllLineMatches();
    if (chained.length >= 3) {
      popTileTargets(chained, { chain: true });
      return;
    }
    ensureTileMoves();
    tileBusy = false;
  }, wait);
}

document.getElementById("tilesReset")?.addEventListener("click", buildTiles);
document.getElementById("tilesCyclePack")?.addEventListener("click", cycleTilePack);

/* —— Beans —— */
const beansCanvas = document.getElementById("beansCanvas");
const beansCtx = beansCanvas.getContext("2d");
const beans = [];
const BEAN_BIN = 8;
const BEAN_CAP_DESKTOP = 420;
const BEAN_CAP_LITE = 180;
function beanCap() {
  return isLiteAnim() ? BEAN_CAP_LITE : BEAN_CAP_DESKTOP;
}
const CANDY_COLORS = ["#e06a8a", "#5aa8a2", "#e0a04a", "#7aa0d0", "#c46ad4"];
const BEAN_TYPES = [
  { id: "mung", w: 24, fill: "#6f8f3a", hi: "#d5e7a2", rx: 1.15, ry: 0.72 },
  { id: "red", w: 22, fill: "#9c3030", hi: "#e8a090", rx: 1.05, ry: 0.78 },
  { id: "black", w: 16, fill: "#241c22", hi: "#6a5c64", rx: 1.08, ry: 0.7 },
  { id: "coffee", w: 20, fill: "#6a4324", hi: "#c9a36a", rx: 1.22, ry: 0.66 },
  { id: "candy", w: 16, fill: "", hi: "#fff6ee", rx: 0.95, ry: 0.95 },
  { id: "gold", w: 2, fill: "#e8c56a", hi: "#fff8e4", rx: 1.12, ry: 0.74 },
];
const BEAN_WEIGHT = BEAN_TYPES.reduce((s, t) => s + t.w, 0);
let beansPouring = false;
let beansRaf = 0;
let beanPointer = { x: 0, y: 0, zone: "pour" };
let beanSfxAt = 0;
let beanPile = [];
const beansZoneHint = document.getElementById("beansZoneHint");
const BEAN_ZONE_LABEL = {
  fountain: "区位：上方喷泉 · 豆子往上喷",
  pour: "区位：中间倾倒 · 从点位往下倒",
  windL: "区位：左侧带风 · 豆子往左甩",
  windR: "区位：右侧带风 · 豆子往右甩",
  kick: "区位：下方踢散 · 把堆好的豆子踢飞",
};

function pickBeanType() {
  let n = Math.random() * BEAN_WEIGHT;
  for (const t of BEAN_TYPES) {
    n -= t.w;
    if (n <= 0) return t;
  }
  return BEAN_TYPES[0];
}

function beanZone(x, y) {
  const nx = x / Math.max(1, beansCanvas.width);
  const ny = y / Math.max(1, beansCanvas.height);
  if (ny < 0.3) return "fountain";
  if (ny > 0.72) return "kick";
  if (nx < 0.2) return "windL";
  if (nx > 0.8) return "windR";
  return "pour";
}

function setBeanZoneHint(zone) {
  if (beansZoneHint) beansZoneHint.textContent = BEAN_ZONE_LABEL[zone] || BEAN_ZONE_LABEL.pour;
}

function beanPoint(e) {
  const rect = beansCanvas.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * beansCanvas.width;
  const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * beansCanvas.height;
  const zone = beanZone(x, y);
  beanPointer = { x, y, zone };
  setBeanZoneHint(zone);
}

function resizeBeans() {
  const rect = beansCanvas.parentElement.getBoundingClientRect();
  const w = Math.max(280, Math.floor(rect.width || beansCanvas.clientWidth || 320));
  const h = Math.min(420, Math.max(280, Math.floor(window.innerHeight * 0.42)));
  if (beansCanvas.width !== w) beansCanvas.width = w;
  if (beansCanvas.height !== h) beansCanvas.height = h;
}

function spawnBean(mode, x, y) {
  const type = pickBeanType();
  const r = type.id === "gold" ? 4.2 + Math.random() * 1.5 : 2.8 + Math.random() * 2.2;
  let px = x;
  let py = -r;
  let vx = (Math.random() - 0.5) * 1.4;
  let vy = 1.4 + Math.random() * 1.6;
  if (mode === "fountain") {
    py = y;
    vx = (Math.random() - 0.5) * 3.4;
    vy = -(4.2 + Math.random() * 3.2);
  } else if (mode === "windL") {
    py = Math.min(y * 0.25, 18);
    vx = -(2.4 + Math.random() * 2.2);
  } else if (mode === "windR") {
    py = Math.min(y * 0.25, 18);
    vx = 2.4 + Math.random() * 2.2;
  } else {
    px = x + (Math.random() - 0.5) * 16;
    vx += (x / Math.max(1, beansCanvas.width) - 0.5) * 1.6;
  }
  const bean = {
    x: px,
    y: py,
    vx,
    vy,
    r,
    rot: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.18,
    fill: type.id === "candy" ? CANDY_COLORS[(Math.random() * CANDY_COLORS.length) | 0] : type.fill,
    hi: type.hi,
    rx: type.rx,
    ry: type.ry,
    id: type.id,
    settled: false,
  };
  beans.push(bean);
  return bean;
}

function kickBeans(x, y) {
  for (const b of beans) {
    const dx = b.x - x;
    const dy = b.y - y;
    const d = Math.hypot(dx, dy) || 1;
    if (d < 96) {
      const f = (1 - d / 96) * 7.2;
      b.vx += (dx / d) * f;
      b.vy -= f * 0.85;
      b.settled = false;
    }
  }
}

function beanSfx(kind) {
  const now = performance.now();
  if (now - beanSfxAt < 80) return;
  beanSfxAt = now;
  const j = 0.88 + Math.random() * 0.28;
  if (kind === "gold") {
    sfx(playDing, 1.25 + Math.random() * 0.3);
    sfx(playBean, 1.35 + Math.random() * 0.25);
  } else if (kind === "candy") sfx(playBean, 1.3 + Math.random() * 0.35);
  else if (kind === "kick") sfx(playThud, 0.9 + Math.random() * 0.2);
  else if (kind === "black" || kind === "coffee") sfx(playBean, 0.72 + Math.random() * 0.18);
  else sfx(playBean, j);
}

function pourBeans(burst) {
  const { x, y, zone } = beanPointer;
  if (zone === "kick") {
    kickBeans(x, y);
    beanSfx("kick");
    if (burst) for (let i = 0; i < 6; i++) spawnBean("pour", x, y);
    return;
  }
  const n = burst ? 14 : zone === "fountain" ? 2 : 3;
  let heard = null;
  for (let i = 0; i < n; i++) {
    const b = spawnBean(zone, x, y);
    if (b.id === "gold") heard = "gold";
    else if (!heard) heard = b.id;
  }
  if (heard) beanSfx(heard);
}

function stopBeans() {
  beansPouring = false;
  if (beansRaf) cancelAnimationFrame(beansRaf);
  beansRaf = 0;
}

function startBeans() {
  resizeBeans();
  if (!beansRaf) beansRaf = requestAnimationFrame(tickBeans);
}

function tickBeans() {
  if (activeTool !== "beans" || document.hidden) {
    beansRaf = 0;
    return;
  }
  const w = beansCanvas.width;
  const h = beansCanvas.height;
  beansCtx.fillStyle = "#121820";
  beansCtx.fillRect(0, 0, w, h);
  beansCtx.fillStyle = "rgba(201, 166, 107, 0.1)";
  beansCtx.beginPath();
  beansCtx.ellipse(w * 0.5, h - 2, w * 0.46, 26, 0, Math.PI, 0);
  beansCtx.fill();

  if (beansPouring) pourBeans(false);

  for (const b of beans) {
    if (!b.settled) {
      b.vy += 0.28;
      b.vx *= 0.994;
      b.x += b.vx;
      b.y += b.vy;
      b.rot += b.spin;
    }
    if (b.x < b.r) {
      b.x = b.r;
      b.vx = Math.abs(b.vx) * 0.55;
    } else if (b.x > w - b.r) {
      b.x = w - b.r;
      b.vx = -Math.abs(b.vx) * 0.55;
    }
  }

  const bins = Math.ceil(w / BEAN_BIN) + 2;
  if (beanPile.length !== bins) beanPile = new Array(bins).fill(0);
  else beanPile.fill(0);
  const order = beans.map((_, i) => i).sort((i, j) => beans[j].y - beans[i].y);
  const floor = h - 6;
  for (const idx of order) {
    const b = beans[idx];
    const i = Math.max(0, Math.min(beanPile.length - 1, (b.x / BEAN_BIN) | 0));
    const rest = floor - beanPile[i] - b.r * b.ry;
    if (b.y >= rest) {
      b.y = rest;
      if (b.vy > 0.7) {
        b.vy *= -0.2;
        b.vx *= 0.84;
        b.settled = false;
      } else {
        b.vy = 0;
        b.vx *= 0.72;
        b.settled = Math.abs(b.vx) < 0.2;
      }
      const thick = b.r * b.ry * 1.65;
      const spread = Math.max(0, Math.round((b.r * b.rx) / BEAN_BIN));
      for (let k = -spread; k <= spread; k++) {
        const j = i + k;
        if (j < 0 || j >= beanPile.length) continue;
        beanPile[j] += thick * (1 - Math.abs(k) / (spread + 1));
      }
    }
  }

  const beanLimit = beanCap();
  if (beans.length > beanLimit) {
    let over = beans.length - beanLimit;
    for (let i = 0; i < beans.length && over > 0; i++) {
      if (!beans[i].settled) continue;
      beans.splice(i, 1);
      i--;
      over--;
    }
    if (beans.length > beanLimit + 40) beans.splice(0, beans.length - beanLimit);
  }

  for (const b of beans) {
    beansCtx.save();
    beansCtx.translate(b.x, b.y);
    beansCtx.rotate(b.rot);
    beansCtx.beginPath();
    beansCtx.ellipse(0, 0, b.r * b.rx, b.r * b.ry, 0, 0, Math.PI * 2);
    beansCtx.fillStyle = b.fill;
    beansCtx.fill();
    if (b.id === "black") {
      beansCtx.strokeStyle = "rgba(230, 220, 210, 0.28)";
      beansCtx.lineWidth = 1;
      beansCtx.stroke();
    }
    beansCtx.beginPath();
    beansCtx.ellipse(-b.r * 0.22, -b.r * 0.2, b.r * 0.32, b.r * 0.18, -0.5, 0, Math.PI * 2);
    beansCtx.fillStyle = b.hi;
    beansCtx.globalAlpha = b.id === "gold" ? 0.95 : 0.5;
    beansCtx.fill();
    if (b.id === "coffee") {
      beansCtx.globalAlpha = 0.7;
      beansCtx.strokeStyle = "rgba(28, 14, 6, 0.7)";
      beansCtx.lineWidth = 0.9;
      beansCtx.beginPath();
      beansCtx.moveTo(-b.r * 0.4, 0);
      beansCtx.quadraticCurveTo(0, b.r * 0.28, b.r * 0.4, 0);
      beansCtx.stroke();
    }
    if (b.id === "gold") {
      beansCtx.globalAlpha = 0.85;
      beansCtx.strokeStyle = "#fff4cc";
      beansCtx.lineWidth = 1.1;
      beansCtx.beginPath();
      beansCtx.ellipse(0, 0, b.r * b.rx, b.r * b.ry, 0, 0, Math.PI * 2);
      beansCtx.stroke();
    }
    beansCtx.restore();
  }

  beansRaf = requestAnimationFrame(tickBeans);
}

beansCanvas.addEventListener("pointerdown", (e) => {
  beanPoint(e);
  beansPouring = true;
  pourBeans(true);
});
beansCanvas.addEventListener("pointermove", (e) => {
  beanPoint(e);
  if (!beansPouring) return;
});
beansCanvas.addEventListener("pointerup", () => (beansPouring = false));
beansCanvas.addEventListener("pointerleave", () => {
  beansPouring = false;
  if (beansZoneHint) beansZoneHint.textContent = "点不同区域：上喷泉 · 中倾倒 · 左右带风 · 下踢散";
});
document.getElementById("beansClear").addEventListener("click", () => {
  beans.length = 0;
});

/* —— Fireworks (过年) —— */
const fwCanvas = document.getElementById("fireworksCanvas");
const fwCtx = fwCanvas.getContext("2d");
const fwSparks = [];
const fwRockets = [];
const fwFlash = [];
const FW_CAP_DESKTOP = 520;
const FW_CAP_LITE = 220;
function fwCap() {
  return isLiteAnim() ? FW_CAP_LITE : FW_CAP_DESKTOP;
}
const FW_PALETTES = [
  ["#e23d3d", "#ffd36a", "#fff1c9", "#b11226"],
  ["#f0c66a", "#fff6d4", "#e07a4a", "#c9a66b"],
  ["#c81e1e", "#f6e7c1", "#ffb703", "#7a1020"],
  ["#ff4d6d", "#ffd60a", "#ffe5ec", "#c1121f"],
];
const FW_SHAPES = ["peony", "willow", "ring", "chrysanthemum", "grand"];
const FW_WORDS = ["福", "春", "喜", "旺", "乐", "安", "发"];
let fwRaf = 0;
let fwRiseAt = 0;
let fwBurstAt = 0;
let fwTapAt = 0;
let fwTapCount = 0;
let fwShowOn = false;
let fwShowTimer = 0;
let fwSkyFlash = 0;
const fireworksHint = document.getElementById("fireworksHint");
const fireworksShowBtn = document.getElementById("fireworksShow");

function resizeFireworks() {
  const rect = fwCanvas.parentElement.getBoundingClientRect();
  const w = Math.max(280, Math.floor(rect.width || 320));
  const h = Math.min(460, Math.max(300, Math.floor(window.innerHeight * 0.46)));
  if (fwCanvas.width !== w) fwCanvas.width = w;
  if (fwCanvas.height !== h) fwCanvas.height = h;
}

function fwPickShape(forceGrand) {
  if (forceGrand || Math.random() < 0.14) return "grand";
  return FW_SHAPES[(Math.random() * (FW_SHAPES.length - 1)) | 0];
}

function fwBurst(x, y, palette, power, shape) {
  const kind = shape || fwPickShape();
  const isGrand = kind === "grand";
  const lite = isLiteAnim();
  const room = fwCap() - fwSparks.length;
  let count = Math.min(
    isGrand
      ? (lite ? 36 : 70) + ((Math.random() * (lite ? 18 : 40)) | 0)
      : (lite ? 14 : 28) + ((Math.random() * (lite ? 10 : 22)) | 0),
    Math.max(0, room)
  );
  if (kind === "willow") count = Math.min(count, Math.floor(count * 0.85));
  const pow = power * (isGrand ? 1.55 + Math.random() * 0.35 : 1);
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / Math.max(1, count) + Math.random() * 0.2;
    let sp = (1.1 + Math.random() * 3.2) * pow;
    let vx = Math.cos(a) * sp;
    let vy = Math.sin(a) * sp;
    let g = 0.03 + Math.random() * 0.02;
    let trail = Math.random() < 0.35;
    let decay = 0.008 + Math.random() * 0.012;
    let r = 1.2 + Math.random() * 1.7;
    if (kind === "willow") {
      vy = Math.abs(vy) * 0.35 + 0.8 + Math.random() * 1.6;
      vx *= 0.7;
      g = 0.05 + Math.random() * 0.03;
      trail = true;
      decay = 0.006 + Math.random() * 0.008;
    } else if (kind === "ring") {
      sp = (2.2 + Math.random() * 0.8) * pow;
      vx = Math.cos(a) * sp;
      vy = Math.sin(a) * sp;
      g = 0.015;
      trail = false;
      r = 1.5 + Math.random();
    } else if (kind === "chrysanthemum") {
      const spokes = 12;
      const spoke = i % spokes;
      const along = (i / count) * 2.8 * pow;
      const ang = (Math.PI * 2 * spoke) / spokes + Math.random() * 0.08;
      vx = Math.cos(ang) * along;
      vy = Math.sin(ang) * along;
      trail = true;
      decay = 0.01 + Math.random() * 0.01;
    } else if (isGrand) {
      sp = (1.6 + Math.random() * 4.2) * pow;
      vx = Math.cos(a) * sp * (0.85 + Math.random() * 0.35);
      vy = Math.sin(a) * sp * (0.85 + Math.random() * 0.35);
      trail = Math.random() < 0.55;
      decay = 0.005 + Math.random() * 0.009;
      r = 1.6 + Math.random() * 2.4;
      g = 0.022 + Math.random() * 0.02;
    }
    fwSparks.push({
      x,
      y,
      vx,
      vy,
      life: isGrand ? 1.15 : 1,
      decay,
      color: palette[(Math.random() * palette.length) | 0],
      r,
      trail,
      g,
    });
  }
  // Grand: secondary delayed rings + sky flash
  if (isGrand) {
    fwSkyFlash = Math.max(fwSkyFlash, 0.55 + Math.random() * 0.35);
    const pal2 = FW_PALETTES[(Math.random() * FW_PALETTES.length) | 0];
    setTimeout(() => {
      if (activeTool !== "fireworks") return;
      fwBurst(x + (Math.random() - 0.5) * 28, y + (Math.random() - 0.5) * 20, pal2, 0.85, "ring");
      fwBurst(x + (Math.random() - 0.5) * 40, y + 10 + Math.random() * 16, pal2, 0.7, "chrysanthemum");
    }, 120 + Math.random() * 160);
    if (fwFlash.length < 8) {
      fwFlash.push({
        x,
        y: y - 12,
        text: Math.random() < 0.5 ? "大烟花" : "炸上天",
        life: 1.2,
        color: "#ffd36a",
      });
    }
  } else if (Math.random() < 0.28 && fwFlash.length < 6) {
    fwFlash.push({
      x,
      y,
      text: FW_WORDS[(Math.random() * FW_WORDS.length) | 0],
      life: 1,
      color: Math.random() < 0.5 ? "#ffd36a" : "#ffe5ec",
    });
  }
  const now = performance.now();
  if (now - fwBurstAt > (isGrand ? 40 : 90)) {
    fwBurstAt = now;
    sfx(playFireworkBurst, 0.9 + Math.random() * 0.25, isGrand ? 1.25 + Math.random() * 0.2 : 0.85 + Math.random() * 0.35);
    if (isGrand) sfx(playThud, 0.85 + Math.random() * 0.2);
  }
  if (fireworksHint && !fwShowOn) {
    const names = {
      peony: "牡丹",
      willow: "柳絮",
      ring: "圆环",
      chrysanthemum: "菊爆",
      grand: "大烟花",
    };
    fireworksHint.textContent = isGrand
      ? "大烟花炸开了！"
      : `这一朵：${names[kind] || "礼花"} · 红金过年味`;
  }
}

function fwCracker(x, y) {
  const pal = FW_PALETTES[0];
  for (let k = 0; k < 5; k++) {
    const ox = x + (Math.random() - 0.5) * 70;
    const oy = y + (Math.random() - 0.5) * 28;
    fwBurst(ox, oy, pal, 0.55 + Math.random() * 0.25, "ring");
  }
  if (fwFlash.length < 6) {
    fwFlash.push({ x, y: y - 18, text: "鞭炮", life: 1, color: "#ffd36a" });
  }
  sfx(playCrack, 1.1 + Math.random() * 0.3, false);
  sfx(playPop, 1.15 + Math.random() * 0.35);
  sfx(playFireworkBurst, 1.15 + Math.random() * 0.2, 0.55 + Math.random() * 0.25);
}

function fwLaunch(x, y, opts = {}) {
  const grand = opts.grand || Math.random() < 0.16;
  if (fwRockets.length > (fwShowOn ? 12 : 8)) fwRockets.shift();
  fwRockets.push({
    x: x + (Math.random() - 0.5) * 36,
    y: fwCanvas.height - 6,
    tx: x,
    ty: Math.min(y, fwCanvas.height * (grand ? 0.42 : 0.55)),
    vy: grand ? -6.8 - Math.random() * 1.6 : -5.5 - Math.random() * 1.4,
    color: Math.random() < 0.45 ? "#f0c66a" : "#e23d3d",
    pal: FW_PALETTES[(Math.random() * FW_PALETTES.length) | 0],
    shape: fwPickShape(grand),
    grand,
  });
  const now = performance.now();
  if (now - fwRiseAt > (fwShowOn ? 45 : 80)) {
    fwRiseAt = now;
    sfx(playFireworkRise, 0.85 + Math.random() * 0.35);
  }
}

function fwRandomShowShot() {
  const w = fwCanvas.width;
  const h = fwCanvas.height;
  const n = 1 + ((Math.random() * 2.4) | 0);
  for (let i = 0; i < n; i++) {
    const x = w * (0.08 + Math.random() * 0.84);
    const y = h * (0.12 + Math.random() * 0.48);
    if (Math.random() < 0.18) fwBurst(x, y + h * 0.25, FW_PALETTES[0], 0.65, "ring");
    else fwLaunch(x, y, { grand: Math.random() < 0.22 });
  }
  if (Math.random() < 0.12) {
    fwCracker(w * (0.2 + Math.random() * 0.6), h * 0.72);
  }
}

function setFireworksShow(on) {
  fwShowOn = on;
  if (fireworksShowBtn) {
    fireworksShowBtn.setAttribute("aria-pressed", on ? "true" : "false");
    fireworksShowBtn.textContent = on ? "停止连放" : "满屏连放";
    fireworksShowBtn.classList.toggle("btn-primary", !on);
    fireworksShowBtn.classList.toggle("btn-ghost", on);
  }
  clearInterval(fwShowTimer);
  fwShowTimer = 0;
  if (on) {
    if (fireworksHint) fireworksHint.textContent = "满屏连放中 · 再点按钮可停";
    fwRandomShowShot();
    fwShowTimer = setInterval(fwRandomShowShot, 420);
  } else if (fireworksHint) {
    fireworksHint.textContent = "点夜空放礼花；偶有大烟花；连点开鞭炮；可开「满屏连放」";
  }
}

function stopFireworks() {
  setFireworksShow(false);
  if (fwRaf) cancelAnimationFrame(fwRaf);
  fwRaf = 0;
  fwSparks.length = 0;
  fwRockets.length = 0;
  fwFlash.length = 0;
  fwSkyFlash = 0;
}

function startFireworks() {
  resizeFireworks();
  fwCtx.fillStyle = "#080a10";
  fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);
  if (fireworksHint) {
    fireworksHint.textContent = "点夜空放礼花；偶有大烟花；连点开鞭炮；可开「满屏连放」";
  }
  if (!fwRaf) fwRaf = requestAnimationFrame(tickFireworks);
}

function tickFireworks() {
  if (activeTool !== "fireworks" || document.hidden) {
    fwRaf = 0;
    return;
  }
  const w = fwCanvas.width;
  const h = fwCanvas.height;
  fwCtx.fillStyle = "rgba(8, 10, 16, 0.28)";
  fwCtx.fillRect(0, 0, w, h);
  // Soft red glow wash for CNY night sky
  const sky = fwCtx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "rgba(90, 18, 28, 0.12)");
  sky.addColorStop(0.55, "rgba(8, 10, 16, 0)");
  sky.addColorStop(1, "rgba(40, 12, 10, 0.18)");
  fwCtx.fillStyle = sky;
  fwCtx.fillRect(0, 0, w, h);
  if (fwSkyFlash > 0.01) {
    fwCtx.fillStyle = `rgba(255, 210, 140, ${fwSkyFlash * 0.35})`;
    fwCtx.fillRect(0, 0, w, h);
    fwSkyFlash *= 0.88;
  }
  fwCtx.fillStyle = "rgba(240, 226, 200, 0.55)";
  for (let i = 0; i < 16; i++) {
    fwCtx.globalAlpha = 0.2 + (i % 4) * 0.1;
    fwCtx.fillRect((((i * 97) % 100) / 100) * w, (((i * 53) % 62) / 100) * h, 1.3, 1.3);
  }
  fwCtx.globalAlpha = 1;

  for (let i = fwRockets.length - 1; i >= 0; i--) {
    const r = fwRockets[i];
    r.vy -= 0.06;
    r.x += (r.tx - r.x) * 0.045;
    r.y += r.vy;
    if (fwSparks.length < fwCap()) {
      fwSparks.push({
        x: r.x,
        y: r.y + 4,
        vx: (Math.random() - 0.5) * 0.4,
        vy: 1.1,
        life: 0.55,
        decay: 0.045,
        color: r.color,
        r: 1.2,
        trail: false,
        g: 0.02,
      });
    }
    fwCtx.fillStyle = r.color;
    fwCtx.beginPath();
    fwCtx.arc(r.x, r.y, 2.1, 0, Math.PI * 2);
    fwCtx.fill();
    if (r.y <= r.ty || r.vy > -0.35) {
      fwBurst(r.x, r.y, r.pal, r.grand ? 1.35 : 1, r.shape);
      fwRockets.splice(i, 1);
    }
  }

  for (let i = fwSparks.length - 1; i >= 0; i--) {
    const s = fwSparks[i];
    s.vy += s.g;
    s.x += s.vx;
    s.y += s.vy;
    s.life -= s.decay;
    if (s.life <= 0) {
      fwSparks.splice(i, 1);
      continue;
    }
    fwCtx.globalAlpha = Math.max(0, s.life);
    fwCtx.fillStyle = s.color;
    fwCtx.beginPath();
    fwCtx.arc(s.x, s.y, Math.max(0.4, s.r * s.life), 0, Math.PI * 2);
    fwCtx.fill();
    if (s.trail) {
      fwCtx.strokeStyle = s.color;
      fwCtx.lineWidth = 1;
      fwCtx.beginPath();
      fwCtx.moveTo(s.x, s.y);
      fwCtx.lineTo(s.x - s.vx * 3, s.y - s.vy * 3);
      fwCtx.stroke();
    }
  }

  for (let i = fwFlash.length - 1; i >= 0; i--) {
    const f = fwFlash[i];
    f.life -= 0.018;
    f.y -= 0.35;
    if (f.life <= 0) {
      fwFlash.splice(i, 1);
      continue;
    }
    fwCtx.globalAlpha = Math.max(0, f.life);
    fwCtx.fillStyle = f.color;
    fwCtx.font = `700 ${Math.round(18 + f.life * 10)}px "Noto Serif SC", serif`;
    fwCtx.textAlign = "center";
    fwCtx.fillText(f.text, f.x, f.y);
  }

  fwCtx.globalAlpha = 1;
  const sparkCap = fwCap();
  if (fwSparks.length > sparkCap) fwSparks.splice(0, fwSparks.length - sparkCap);
  fwRaf = requestAnimationFrame(tickFireworks);
}

function fwPoint(e) {
  const rect = fwCanvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * fwCanvas.width,
    y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * fwCanvas.height,
  };
}

fwCanvas.addEventListener("pointerdown", (e) => {
  const p = fwPoint(e);
  const now = performance.now();
  if (now - fwTapAt < 280) fwTapCount += 1;
  else fwTapCount = 1;
  fwTapAt = now;

  if (fwTapCount >= 3) {
    fwCracker(p.x, Math.min(p.y, fwCanvas.height * 0.7));
    fwTapCount = 0;
    return;
  }
  if (p.y > fwCanvas.height * 0.78) fwBurst(p.x, p.y, FW_PALETTES[0], 0.72, "ring");
  else fwLaunch(p.x, p.y);
});
fireworksShowBtn?.addEventListener("click", () => {
  setFireworksShow(!fwShowOn);
});
document.getElementById("fireworksClear").addEventListener("click", () => {
  fwSparks.length = 0;
  fwRockets.length = 0;
  fwFlash.length = 0;
  fwSkyFlash = 0;
});

/* —— Void / black hole —— */
const voidText = document.getElementById("voidText");
const voidWord = document.getElementById("voidWord");
const voidQueueEl = document.getElementById("voidQueueList");
const voidStat = document.getElementById("voidStat");
const voidStage = document.getElementById("voidStage");
const voidDebris = document.getElementById("voidDebris");
const voidHole = document.querySelector("#voidStage .black-hole");
const voidQueue = [];
let voidBusy = false;
let voidAuto = false;
let voidDone = 0;
const VOID_CYCLE_MS = 2500;
const VOID_BIT_COLORS = [
  "rgba(255,230,170,0.95)",
  "rgba(201,166,107,0.9)",
  "rgba(180,220,210,0.85)",
  "rgba(240,210,140,0.9)",
  "rgba(230,238,248,0.7)",
];

function renderVoidQueue() {
  voidStat.textContent = voidQueue.length
    ? `待吞 ${voidQueue.length} 条 · 已吞 ${voidDone}`
    : voidDone
      ? `清单空了 · 已吞 ${voidDone}`
      : "清单 0 条 · 先写几条加进来";
  voidQueueEl.innerHTML = voidQueue
    .map(
      (t, i) => `<li class="vent-queue-item">
      <span class="vent-queue-text">${escapeHtml(t)}</span>
      <button type="button" class="btn btn-ghost vent-queue-go" data-i="${i}" ${
        voidBusy || voidAuto ? "disabled" : ""
      }>吞这条</button>
    </li>`
    )
    .join("");
}

function addVoidItem() {
  const text = voidText.value.trim();
  if (!text) return voidText.focus();
  if (voidQueue.length >= 30) return;
  voidQueue.push(text);
  voidText.value = "";
  renderVoidQueue();
  voidText.focus();
}

function voidEdgeOffset(spread = 0.38) {
  if (!voidStage) return { ox: 0, oy: -90, rot: -12 };
  const rect = voidStage.getBoundingClientRect();
  const angle = Math.random() * Math.PI * 2;
  const rx = rect.width * (0.28 + Math.random() * spread);
  const ry = rect.height * (0.26 + Math.random() * spread * 0.85);
  return {
    ox: Math.cos(angle) * rx,
    oy: Math.sin(angle) * ry,
    rot: (Math.random() * 28 - 14) | 0,
  };
}

function setVoidWordStart(el, offset) {
  el.style.setProperty("--ox", `${offset.ox}px`);
  el.style.setProperty("--oy", `${offset.oy}px`);
  el.style.setProperty("--rot", `${offset.rot}deg`);
}

function fillVoidChars(text) {
  const chars = Array.from(text);
  voidWord.innerHTML = chars
    .map((ch, i) => {
      const toward = -0.35 + Math.random() * 0.7;
      const cx = toward * 28;
      const cy = toward * 28;
      const cr = 200 + Math.random() * 220;
      return `<span class="void-ch" style="--i:${i};--cx:${cx}px;--cy:${cy}px;--cr:${cr}deg">${
        ch === " " ? "&nbsp;" : escapeHtml(ch)
      }</span>`;
    })
    .join("");
}

function spawnVoidDebris(count = 10, fromOffset = null) {
  if (!voidDebris || !voidStage) return;
  const rect = voidStage.getBoundingClientRect();
  const cx = rect.width / 2;
  const cy = rect.height / 2;
  for (let i = 0; i < count; i++) {
    const bit = document.createElement("span");
    bit.className = "void-bit";
    let x;
    let y;
    if (fromOffset && i < count * 0.55) {
      x = cx + fromOffset.ox * (0.55 + Math.random() * 0.45) + (Math.random() - 0.5) * 36;
      y = cy + fromOffset.oy * (0.55 + Math.random() * 0.45) + (Math.random() - 0.5) * 28;
    } else {
      const angle = Math.random() * Math.PI * 2;
      const dist = 48 + Math.random() * Math.min(rect.width, rect.height) * 0.38;
      x = cx + Math.cos(angle) * dist;
      y = cy + Math.sin(angle) * dist * 0.72;
    }
    const size = 2 + Math.random() * 4;
    bit.style.setProperty("--x", `${x}px`);
    bit.style.setProperty("--y", `${y}px`);
    bit.style.setProperty("--dx", `${cx - x}px`);
    bit.style.setProperty("--dy", `${cy - y}px`);
    bit.style.setProperty("--s", `${size}px`);
    bit.style.setProperty("--c", VOID_BIT_COLORS[i % VOID_BIT_COLORS.length]);
    bit.style.setProperty("--life", `${0.55 + Math.random() * 0.55}s`);
    voidDebris.appendChild(bit);
    bit.addEventListener("animationend", () => bit.remove(), { once: true });
  }
}

function spawnVoidGlyphs(text, offset) {
  if (!voidDebris || !voidStage) return;
  const rect = voidStage.getBoundingClientRect();
  const cx = rect.width / 2;
  const cy = rect.height / 2;
  const chars = Array.from(text).filter((c) => c.trim()).slice(0, 8);
  chars.forEach((ch, i) => {
    const bit = document.createElement("span");
    bit.className = "void-bit is-glyph";
    bit.textContent = ch;
    const x = cx + offset.ox * (0.7 - i * 0.04) + (Math.random() - 0.5) * 40;
    const y = cy + offset.oy * (0.7 - i * 0.04) + (Math.random() - 0.5) * 30;
    bit.style.setProperty("--x", `${x}px`);
    bit.style.setProperty("--y", `${y}px`);
    bit.style.setProperty("--dx", `${cx - x}px`);
    bit.style.setProperty("--dy", `${cy - y}px`);
    bit.style.setProperty("--fs", `${0.75 + Math.random() * 0.35}rem`);
    bit.style.setProperty("--c", VOID_BIT_COLORS[i % VOID_BIT_COLORS.length]);
    bit.style.setProperty("--life", `${0.7 + Math.random() * 0.45}s`);
    voidDebris.appendChild(bit);
    bit.addEventListener("animationend", () => bit.remove(), { once: true });
  });
}

function flashVoidPulls(count = 5) {
  if (!voidStage) return;
  for (let i = 0; i < count; i++) {
    const ray = document.createElement("span");
    ray.className = "void-pull";
    ray.style.setProperty("--a", `${(360 / count) * i + Math.random() * 24}deg`);
    ray.style.animationDelay = `${i * 40}ms`;
    voidStage.appendChild(ray);
    ray.addEventListener("animationend", () => ray.remove(), { once: true });
  }
}

function playVoidAnim(text) {
  return new Promise((resolve) => {
    const offset = voidEdgeOffset();
    fillVoidChars(text);
    setVoidWordStart(voidWord, offset);
    voidWord.classList.remove("is-gone", "is-sucked", "is-bundle");
    voidWord.offsetWidth;
    sfx(playVoid, 0.85 + Math.random() * 0.3);
    flashVoidPulls(4);
    spawnVoidDebris(6, offset);
    requestAnimationFrame(() => {
      voidWord.classList.add("is-sucked");
      voidHole?.classList.add("is-feeding");
    });
    setTimeout(() => {
      spawnVoidGlyphs(text, offset);
      spawnVoidDebris(8, offset);
      flashVoidPulls(6);
    }, 380);
    setTimeout(() => {
      spawnVoidDebris(5, { ox: offset.ox * 0.2, oy: offset.oy * 0.2 });
    }, 900);
    setTimeout(() => {
      voidWord.classList.add("is-gone");
      voidWord.classList.remove("is-sucked");
      voidWord.textContent = "";
    }, 1500);
    setTimeout(() => {
      voidHole?.classList.remove("is-feeding");
      resolve();
    }, VOID_CYCLE_MS);
  });
}

function playVoidBundleAnim(items) {
  return new Promise((resolve) => {
    const n = items.length;
    const chips = [];
    voidWord.classList.add("is-gone");
    voidWord.classList.remove("is-sucked", "is-bundle");
    voidWord.textContent = "";
    voidQueueEl.classList.add("is-flushing");
    voidHole?.classList.add("is-feasting");
    flashVoidPulls(8);
    spawnVoidDebris(12);
    sfx(playVoid, 1.05 + Math.random() * 0.25);

    const show = items.slice(0, Math.min(n, 7));
    show.forEach((t, i) => {
      const chip = document.createElement("span");
      chip.className = "void-chip";
      chip.textContent = t.slice(0, 16);
      const offset = voidEdgeOffset(0.42);
      setVoidWordStart(chip, offset);
      chip.style.setProperty("--delay", `${80 + i * 90}ms`);
      chip.style.setProperty("--life", `${1.05 + Math.random() * 0.35}s`);
      voidStage.appendChild(chip);
      chips.push({ chip, offset });
      chip.addEventListener("animationend", () => chip.remove(), { once: true });
    });

    setTimeout(() => {
      chips.forEach(({ offset }, i) => {
        setTimeout(() => spawnVoidGlyphs(show[i] || "", offset), i * 50);
      });
      spawnVoidDebris(10);
      sfx(playVoid, 0.7 + Math.random() * 0.2);
    }, 520);

    setTimeout(() => spawnVoidDebris(8), 1100);

    setTimeout(() => {
      chips.forEach(({ chip }) => chip.remove());
      voidQueueEl.classList.remove("is-flushing");
      voidHole?.classList.remove("is-feasting");
      resolve();
    }, 2800);
  });
}

async function voidOne(index = 0) {
  if (voidBusy || !voidQueue.length) return;
  if (index < 0 || index >= voidQueue.length) index = 0;
  voidBusy = true;
  renderVoidQueue();
  const [text] = voidQueue.splice(index, 1);
  renderVoidQueue();
  await playVoidAnim(text);
  voidDone += 1;
  voidBusy = false;
  renderVoidQueue();
  if (voidAuto) {
    if (voidQueue.length) voidOne(0);
    else voidAuto = false;
  }
}

async function voidBundle() {
  if (voidBusy) return;
  if (!voidQueue.length && voidText.value.trim()) addVoidItem();
  if (!voidQueue.length) return voidText.focus();
  voidAuto = false;
  voidBusy = true;
  const items = voidQueue.splice(0, voidQueue.length);
  const n = items.length;
  renderVoidQueue();
  await playVoidBundleAnim(items);
  voidDone += n;
  voidBusy = false;
  renderVoidQueue();
}

document.getElementById("voidAdd").addEventListener("click", addVoidItem);
document.getElementById("voidNext").addEventListener("click", () => {
  voidAuto = false;
  if (!voidQueue.length) {
    addVoidItem();
    if (voidQueue.length) voidOne(0);
    return;
  }
  voidOne(0);
});
document.getElementById("voidBundle").addEventListener("click", voidBundle);
document.getElementById("voidAll").addEventListener("click", () => {
  if (!voidQueue.length && voidText.value.trim()) addVoidItem();
  if (!voidQueue.length) return voidText.focus();
  voidAuto = true;
  if (!voidBusy) voidOne(0);
});
document.getElementById("voidClear").addEventListener("click", () => {
  if (voidBusy) return;
  voidAuto = false;
  voidQueue.length = 0;
  renderVoidQueue();
});
voidQueueEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-i]");
  if (!btn || voidBusy) return;
  voidAuto = false;
  voidOne(Number(btn.dataset.i));
});
voidText.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addVoidItem();
  }
});
renderVoidQueue();

window.addEventListener("resize", () => {
  scheduleVentPickerSync();
  clearTimeout(window.__piankeResize);
  window.__piankeResize = setTimeout(() => {
    syncVentPickerMaxHeight();
    if (activeTool === "bubbles") buildSheet();
    if (activeTool === "sand") resizeSand(false);
    if (activeTool === "pond") resizePond();
    if (activeTool === "scribble") resizeScribble(false);
    if (activeTool === "scratch") resetScratch();
    if (activeTool === "beans") resizeBeans();
    if (activeTool === "fireworks") resizeFireworks();
    if (activeTool === "snowman") resizeSnowman();
    if (activeTool === "dandelion") resizeDande();
    if (activeTool === "swat") resizeSwat();
  }, 150);
});

ventNarrowMq.addEventListener?.("change", () => {
  syncVentPickerMaxHeight();
  syncGalleryFold();
  renderGallery();
});

/* —— 摇一摇 —— */
const shakeStage = document.getElementById("shakeStage");
const shakeBurstEl = document.getElementById("shakeBurst");
const shakeFlashEl = document.getElementById("shakeFlash");
const shakeStatEl = document.getElementById("shakeStat");
const shakeHintEl = document.getElementById("shakeHint");
const shakeEnableBtn = document.getElementById("shakeEnable");
const shakeBurstBtn = document.getElementById("shakeBurstBtn");
let shakeListening = false;
let shakeMotionHandler = null;
let shakePermOk = false;
let lastShakeAt = 0;
let lastAccel = { x: null, y: null, z: null };
let shakeSwipe = null;
let shakeFxTimers = [];
let shakeActiveMode = "";
let shakeRumbleClass = "";

const SHAKE_MODES = ["shatter", "firework", "quake", "danmaku", "static"];
const SHAKE_MODE_LABEL = {
  shatter: "碎裂",
  firework: "烟花",
  quake: "地震",
  danmaku: "弹幕",
  static: "静电",
  jackpot: "大摇",
};
const SHAKE_LINES = [
  "晃掉一点就好",
  "这一下算数了",
  "碎了也没关系",
  "再晃一下也行",
  "气散了就行",
  "抖抖肩膀",
  "先不讲理",
  "甩开就完事",
  "此刻够了",
  "别管它",
  "砰——走你",
  "碎成光点",
  "晃到天亮都行",
  "先出这口气",
  "乱晃也是发泄",
  "震一下就轻松",
];
const SHAKE_JACKPOT_LINES = [
  "大摇！整个人都震开了",
  "天塌一下也没关系",
  "这一下特别响",
  "超级晃——算你赢",
];
const SHAKE_DANMAKU = [
  "滚",
  "算了",
  "哈",
  "呼",
  "啊——",
  "走",
  "散",
  "砰",
  "✨",
  "💥",
  "💢",
  "🌪️",
  "⚡",
  "💫",
];
const SHAKE_MODE_CLASSES = SHAKE_MODES.concat("jackpot").map((m) => `mode-${m}`);
const SHAKE_RUMBLE_CLASSES = ["is-rumble", "is-rumble-soft", "is-rumble-hard", "is-rumble-max"];

function shakePick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shakeLater(fn, ms) {
  const id = setTimeout(() => {
    const i = shakeFxTimers.indexOf(id);
    if (i >= 0) shakeFxTimers.splice(i, 1);
    fn();
  }, ms);
  shakeFxTimers.push(id);
  return id;
}

function clearShakeFx() {
  while (shakeFxTimers.length) clearTimeout(shakeFxTimers.pop());
  if (shakeBurstEl) shakeBurstEl.replaceChildren();
  if (shakeFlashEl) {
    shakeFlashEl.textContent = "";
    shakeFlashEl.classList.remove("is-on", "is-jackpot");
  }
  if (shakeStage) {
    shakeStage.classList.remove(...SHAKE_MODE_CLASSES, ...SHAKE_RUMBLE_CLASSES);
  }
  shakeActiveMode = "";
  shakeRumbleClass = "";
}

function updateShakeStat(extra) {
  if (!shakeStatEl) return;
  const base = `已摇 ${shakeTotal} 下`;
  shakeStatEl.textContent = extra ? `${base} · ${extra}` : base;
}

function pickShakeOutcome(intensity) {
  const jackpotChance = intensity > 2 ? 0.14 : intensity > 1.4 ? 0.09 : 0.06;
  const jackpot = Math.random() < jackpotChance;
  const mode = jackpot ? "jackpot" : shakePick(SHAKE_MODES);
  const line = jackpot ? shakePick(SHAKE_JACKPOT_LINES) : shakePick(SHAKE_LINES);
  let rumble = "is-rumble";
  if (jackpot || mode === "quake") rumble = intensity > 1.6 ? "is-rumble-max" : "is-rumble-hard";
  else if (mode === "static" || mode === "danmaku") rumble = "is-rumble-soft";
  else if (intensity > 1.8) rumble = "is-rumble-hard";
  return { mode, jackpot, line, rumble, label: SHAKE_MODE_LABEL[mode] };
}

function spawnShakeBits(mode, intensity, jackpot) {
  if (!shakeBurstEl) return;
  const frag = document.createDocumentFragment();
  const boost = jackpot ? 1.55 : 1;
  let n = Math.min(28, Math.round((8 + intensity * 6) * boost));
  if (mode === "quake") n = Math.min(16, Math.round(n * 0.7));
  if (mode === "danmaku") n = Math.min(14, 5 + Math.floor(intensity * 3 * boost));
  if (mode === "static") n = Math.min(22, Math.round(n * 0.9));

  for (let i = 0; i < n; i++) {
    const bit = document.createElement("span");
    const angle = Math.random() * Math.PI * 2;
    const dist = (60 + Math.random() * 160) * (0.7 + intensity * 0.25) * boost;
    let dx = Math.cos(angle) * dist;
    let dy = Math.sin(angle) * dist * 0.85;
    let rot = (Math.random() - 0.5) * 480;
    let hue = 30;
    let life = 700;
    let cls = "shake-bit";

    if (mode === "shatter" || (jackpot && i % 5 === 0)) {
      cls += " shake-bit--shard";
      hue = 18 + Math.floor(Math.random() * 42);
      dx *= 1.1;
      dy *= 1.05;
    } else if (mode === "firework" || (jackpot && i % 5 === 1)) {
      cls += " shake-bit--spark";
      hue = Math.floor(Math.random() * 360);
      const r = (40 + Math.random() * 140) * boost;
      dx = Math.cos(angle) * r;
      dy = Math.sin(angle) * r;
      life = 780;
    } else if (mode === "quake" || (jackpot && i % 5 === 2)) {
      cls += " shake-bit--rubble";
      hue = 22 + Math.floor(Math.random() * 28);
      dx = (Math.random() - 0.5) * 220 * boost;
      dy = 40 + Math.random() * 160 * boost;
      rot = (Math.random() - 0.5) * 200;
      life = 820;
    } else if (mode === "danmaku" || (jackpot && i % 5 === 3)) {
      cls += " shake-bit--danmaku";
      bit.textContent = shakePick(SHAKE_DANMAKU);
      hue = 200 + Math.floor(Math.random() * 100);
      dx = (Math.random() < 0.5 ? -1 : 1) * (140 + Math.random() * 200) * boost;
      dy = (Math.random() - 0.5) * 120;
      rot = (Math.random() - 0.5) * 40;
      life = 900;
    } else if (mode === "static" || jackpot) {
      cls += " shake-bit--bolt";
      hue = 175 + Math.floor(Math.random() * 70);
      dx = (Math.random() - 0.5) * 280 * boost;
      dy = (Math.random() - 0.5) * 240 * boost;
      rot = (Math.random() - 0.5) * 90;
      life = 560;
    } else {
      hue = Math.floor(Math.random() * 55) + 18;
    }

    bit.className = cls;
    bit.style.setProperty("--dx", `${dx}px`);
    bit.style.setProperty("--dy", `${dy}px`);
    bit.style.setProperty("--rot", `${rot}deg`);
    bit.style.setProperty("--hue", String(hue));
    bit.style.setProperty("--life", `${life}ms`);
    frag.appendChild(bit);
    shakeLater(() => bit.remove(), life + 40);
  }
  shakeBurstEl.appendChild(frag);
}

function playShakeSfx(mode, intensity, jackpot) {
  if (jackpot) {
    sfx(playThud);
    sfx(playWhoosh, 0.75 + Math.random() * 0.4);
    sfx(playDing, 0.9 + Math.random() * 0.25);
    if (Math.random() > 0.4) sfx(playCrack);
    return;
  }
  const pools = {
    shatter: [
      () => sfx(playCrack),
      () => sfx(playThud),
      () => sfx(playShred),
      () => {
        sfx(playCrack);
        sfx(playThud);
      },
    ],
    firework: [
      () => sfx(playFireworkBurst, 0.9 + Math.random() * 0.3, 0.7 + Math.random() * 0.3),
      () => sfx(playFireworkRise, 0.95 + Math.random() * 0.3),
      () => sfx(playDing, 1 + Math.random() * 0.3),
      () => {
        sfx(playFireworkRise, 1.05 + Math.random() * 0.2);
        sfx(playFireworkBurst, 1.1, 1 + Math.random() * 0.25);
      },
    ],
    quake: [
      () => sfx(playThud),
      () => sfx(playKnock, 0.7 + Math.random() * 0.3),
      () => {
        sfx(playThud);
        sfx(playKnock, 0.85);
      },
      () => sfx(playWhoosh, 0.65),
    ],
    danmaku: [
      () => sfx(playClick),
      () => sfx(playPop, 0.7 + Math.random() * 0.4),
      () => sfx(playWhoosh, 1.15 + Math.random() * 0.3),
      () => sfx(playDing, 1.2),
    ],
    static: [
      () => sfx(playCrack),
      () => sfx(playClick),
      () => sfx(playSplash, 1.2 + Math.random() * 0.3),
      () => {
        sfx(playCrack);
        sfx(playClick);
      },
    ],
  };
  const pool = pools[mode] || pools.shatter;
  shakePick(pool)();
  if (intensity > 1.7 && Math.random() > 0.55) sfx(playWhoosh, 0.8 + Math.random() * 0.35);
}

function showShakeFlash(line, jackpot) {
  if (!shakeFlashEl) return;
  shakeFlashEl.textContent = line;
  shakeFlashEl.classList.remove("is-on", "is-jackpot");
  void shakeFlashEl.offsetWidth;
  shakeFlashEl.classList.add("is-on");
  if (jackpot) shakeFlashEl.classList.add("is-jackpot");
  shakeLater(() => {
    shakeFlashEl.classList.remove("is-on", "is-jackpot");
  }, jackpot ? 1100 : 780);
}

function triggerShakeBurst(intensity = 1) {
  const now = performance.now();
  if (now - lastShakeAt < 280) return;
  lastShakeAt = now;
  const stage = shakeStage;
  if (!stage) return;

  const outcome = pickShakeOutcome(intensity);
  const modeClass = `mode-${outcome.mode}`;

  stage.classList.remove(...SHAKE_MODE_CLASSES, ...SHAKE_RUMBLE_CLASSES);
  void stage.offsetWidth;
  stage.classList.add(modeClass, outcome.rumble);
  shakeActiveMode = modeClass;
  shakeRumbleClass = outcome.rumble;

  spawnShakeBits(outcome.mode, intensity, outcome.jackpot);
  showShakeFlash(outcome.line, outcome.jackpot);
  playShakeSfx(outcome.mode, intensity, outcome.jackpot);

  shakeTotal += 1;
  localStorage.setItem(SHAKE_KEY, String(shakeTotal));
  updateShakeStat(outcome.jackpot ? `大摇 · ${outcome.label}` : outcome.label);

  const hold = outcome.jackpot ? 920 : 520;
  shakeLater(() => {
    stage.classList.remove(outcome.rumble);
    if (shakeRumbleClass === outcome.rumble) shakeRumbleClass = "";
  }, hold);
  shakeLater(() => {
    if (shakeActiveMode === modeClass) {
      stage.classList.remove(modeClass);
      shakeActiveMode = "";
    }
  }, outcome.jackpot ? 1200 : 850);
}

function onDeviceMotion(e) {
  const a = e.accelerationIncludingGravity || e.acceleration;
  if (!a) return;
  const x = a.x || 0;
  const y = a.y || 0;
  const z = a.z || 0;
  if (lastAccel.x == null) {
    lastAccel = { x, y, z };
    return;
  }
  const dx = x - lastAccel.x;
  const dy = y - lastAccel.y;
  const dz = z - lastAccel.z;
  lastAccel = { x, y, z };
  const delta = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (delta > 16) triggerShakeBurst(Math.min(2.6, delta / 14));
}

function startShakeListen() {
  if (shakeListening || !("DeviceMotionEvent" in window)) return;
  shakeMotionHandler = onDeviceMotion;
  window.addEventListener("devicemotion", shakeMotionHandler, { passive: true });
  shakeListening = true;
  if (shakeEnableBtn) shakeEnableBtn.hidden = true;
  if (shakeHintEl) {
    shakeHintEl.textContent = "使劲摇——每次花样不同；也可点「晃一下」";
  }
}

function stopShakeListen() {
  if (shakeListening) {
    window.removeEventListener("devicemotion", shakeMotionHandler);
    shakeListening = false;
    shakeMotionHandler = null;
  }
  lastAccel = { x: null, y: null, z: null };
  clearShakeFx();
}

async function enableShakeMotion() {
  try {
    if (
      typeof DeviceMotionEvent !== "undefined" &&
      typeof DeviceMotionEvent.requestPermission === "function"
    ) {
      const state = await DeviceMotionEvent.requestPermission();
      if (state !== "granted") {
        if (shakeHintEl) {
          shakeHintEl.textContent = "未获得运动权限，可用「晃一下」、滑动或空格代替";
        }
        return;
      }
    }
    shakePermOk = true;
    startShakeListen();
  } catch {
    if (shakeHintEl) {
      shakeHintEl.textContent = "无法开启传感器，请用按钮或滑动代替";
    }
  }
}

function enterShakeTool() {
  updateShakeStat();
  const needsPerm =
    typeof DeviceMotionEvent !== "undefined" &&
    typeof DeviceMotionEvent.requestPermission === "function";
  if (needsPerm && !shakePermOk) {
    if (shakeEnableBtn) shakeEnableBtn.hidden = false;
    if (shakeHintEl) {
      shakeHintEl.textContent = "iPhone 需先点「开启摇一摇」授权；电脑可点、滑或按空格";
    }
  } else if ("DeviceMotionEvent" in window) {
    if (!needsPerm) shakePermOk = true;
    startShakeListen();
  } else if (shakeEnableBtn) {
    shakeEnableBtn.hidden = true;
  }
}

shakeEnableBtn?.addEventListener("click", () => {
  enableShakeMotion();
});

shakeBurstBtn?.addEventListener("click", () => {
  triggerShakeBurst(1.4 + Math.random() * 0.5);
});

bindPanSafePointer(shakeStage, {
  onDown(e) {
    shakeSwipe = { x: e.clientX, y: e.clientY };
  },
  onUp(e) {
    if (!shakeSwipe) return;
    const dx = e.clientX - shakeSwipe.x;
    const dy = e.clientY - shakeSwipe.y;
    shakeSwipe = null;
    const dist = Math.hypot(dx, dy);
    if (dist > 36) triggerShakeBurst(Math.min(2.2, dist / 80));
  },
  onCancel() {
    shakeSwipe = null;
  },
});

shakeStage?.addEventListener("keydown", (e) => {
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    triggerShakeBurst(1.2 + Math.random() * 0.5);
  }
});

function pauseActiveLoops() {
  if (activeTool === "shake") stopShakeListen();
  if (activeTool === "pond") stopPond();
  if (activeTool === "beans") stopBeans();
  if (activeTool === "fireworks") stopFireworks();
  if (activeTool === "snowman") stopSnowman();
  if (activeTool === "dandelion") stopDandelion();
  if (activeTool === "swat") stopSwat();
}

function resumeActiveLoops() {
  if (activeTool === "shake") enterShakeTool();
  if (activeTool === "pond") startPond();
  if (activeTool === "beans") startBeans();
  if (activeTool === "fireworks") startFireworks();
  if (activeTool === "snowman") startSnowman();
  if (activeTool === "dandelion") startDandelion();
  if (activeTool === "swat") startSwat();
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseActiveLoops();
  else resumeActiveLoops();
});

/* —— 堆雪人 —— */
const snowCanvas = document.getElementById("snowmanCanvas");
const snowCtx = snowCanvas?.getContext("2d");
const snowHint = document.getElementById("snowHint");
const snowShapesEl = document.getElementById("snowShapes");
const snowBalls = [];
let snowRaf = 0;
let snowFace = true;
let snowShape = "classic";
const SNOW_CAP = 48;
const SNOW_NAMES = {
  classic: "经典三球",
  tower: "瘦高塔",
  chubby: "胖墩墩",
  lean: "歪脖怪",
  heart: "爱心堆",
  pup: "小狗狗",
  snake: "长虫",
  chaos: "乱堆一气",
};

function resizeSnowman() {
  if (!snowCanvas) return;
  const rect = snowCanvas.parentElement.getBoundingClientRect();
  const w = Math.max(280, Math.floor(rect.width || 320));
  const h = Math.min(440, Math.max(300, Math.floor(window.innerHeight * 0.44)));
  if (snowCanvas.width !== w) snowCanvas.width = w;
  if (snowCanvas.height !== h) snowCanvas.height = h;
}

function stopSnowman() {
  if (snowRaf) cancelAnimationFrame(snowRaf);
  snowRaf = 0;
}

function startSnowman() {
  resizeSnowman();
  if (!snowBalls.length) buildSnowShape(snowShape);
  if (!snowRaf) snowRaf = requestAnimationFrame(tickSnowman);
}

function snowFloor() {
  return snowCanvas.height - 18;
}

function addSnowBall(x, y, r, opts = {}) {
  if (snowBalls.length >= SNOW_CAP) snowBalls.shift();
  snowBalls.push({
    x,
    y,
    r,
    vx: opts.vx || 0,
    vy: opts.vy || 0,
    settled: !!opts.settled,
    face: !!opts.face,
    tint: opts.tint || 1,
  });
}

function clearSnow(keepHint) {
  snowBalls.length = 0;
  if (!keepHint && snowHint) snowHint.textContent = "点画布叠雪球，或选形状一键堆好；推倒最解压";
}

function stackAt(cx, radii, lean = 0) {
  clearSnow(true);
  const floor = snowFloor();
  let y = floor;
  radii.forEach((r, i) => {
    const x = cx + lean * i * r;
    y -= r;
    addSnowBall(x, y, r, { settled: true, face: i === radii.length - 1 });
    y -= r * 0.08;
  });
}

function buildSnowShape(id) {
  snowShape = id;
  const w = snowCanvas.width || 360;
  const cx = w * 0.5;
  const floor = snowFloor();
  snowShapesEl?.querySelectorAll("[data-snow-shape]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.snowShape === id);
  });

  if (id === "classic") {
    stackAt(cx, [46, 34, 22]);
  } else if (id === "tower") {
    stackAt(cx, [28, 24, 20, 16, 12, 9]);
  } else if (id === "chubby") {
    stackAt(cx, [58, 48]);
  } else if (id === "lean") {
    stackAt(cx - 18, [42, 32, 24, 16], 0.55);
  } else if (id === "heart") {
    clearSnow(true);
    const pts = [
      [0, 0, 26],
      [-28, -18, 22],
      [28, -18, 22],
      [-16, -40, 18],
      [16, -40, 18],
      [0, -58, 16],
      [0, 22, 20],
    ];
    pts.forEach(([dx, dy, r], i) => {
      addSnowBall(cx + dx, floor - 70 + dy, r, { settled: true, face: i === 5 });
    });
  } else if (id === "pup") {
    clearSnow(true);
    addSnowBall(cx, floor - 28, 28, { settled: true });
    addSnowBall(cx + 34, floor - 52, 18, { settled: true, face: true });
    addSnowBall(cx - 22, floor - 10, 10, { settled: true });
    addSnowBall(cx + 8, floor - 10, 10, { settled: true });
    addSnowBall(cx + 48, floor - 66, 7, { settled: true });
    addSnowBall(cx + 52, floor - 58, 6, { settled: true });
  } else if (id === "snake") {
    clearSnow(true);
    for (let i = 0; i < 9; i++) {
      const x = w * 0.14 + i * (w * 0.09);
      const y = floor - 18 - Math.sin(i * 0.9) * 16 - (i === 8 ? 8 : 0);
      addSnowBall(x, y, 14 - i * 0.4, { settled: true, face: i === 8 });
    }
  } else if (id === "chaos") {
    clearSnow(true);
    for (let i = 0; i < 16; i++) {
      addSnowBall(
        w * (0.18 + Math.random() * 0.64),
        floor - 20 - Math.random() * 160,
        10 + Math.random() * 22,
        { settled: false, vy: Math.random() * 2, face: i === 15 }
      );
    }
  }
  snowFace = true;
  if (snowHint) snowHint.textContent = `形状：${SNOW_NAMES[id] || id} · 点空白处继续加球`;
  sfx(playSnow, 0.85 + Math.random() * 0.25);
  sfx(playThud, 0.8 + Math.random() * 0.2);
}

function dropSnowAt(clientX, clientY) {
  const rect = snowCanvas.getBoundingClientRect();
  const x = ((clientX - rect.left) / Math.max(1, rect.width)) * snowCanvas.width;
  const y = ((clientY - rect.top) / Math.max(1, rect.height)) * snowCanvas.height;
  const r = 14 + Math.random() * 16;
  addSnowBall(x, Math.min(y, snowFloor() - r - 4), r, {
    vy: 1.2,
    face: snowBalls.every((b) => !b.face),
  });
  sfx(playSnow, 0.9 + Math.random() * 0.4);
  if (snowHint) snowHint.textContent = `已叠 ${snowBalls.length} 球 · 再点继续，或换形状`;
}

function smashSnow() {
  for (const b of snowBalls) {
    b.settled = false;
    b.vx += (Math.random() - 0.5) * 10;
    b.vy -= 3 + Math.random() * 5;
    b.face = false;
  }
  sfx(playSnow, 0.7 + Math.random() * 0.2);
  sfx(playWhoosh, 0.85 + Math.random() * 0.25);
  if (snowHint) snowHint.textContent = "推倒啦！再选个形状重新堆";
}

function resolveSnow() {
  const floor = snowFloor();
  const w = snowCanvas.width;
  for (let n = 0; n < 3; n++) {
    for (let i = 0; i < snowBalls.length; i++) {
      const a = snowBalls[i];
      for (let j = i + 1; j < snowBalls.length; j++) {
        const b = snowBalls[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.01;
        const min = a.r + b.r - 1.5;
        if (dist < min) {
          const overlap = (min - dist) * 0.5;
          const nx = dx / dist;
          const ny = dy / dist;
          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;
          if (!a.settled) {
            a.vx -= nx * 0.4;
            a.vy -= ny * 0.4;
          }
          if (!b.settled) {
            b.vx += nx * 0.4;
            b.vy += ny * 0.4;
          }
        }
      }
      if (a.y + a.r >= floor) {
        a.y = floor - a.r;
        if (a.vy > 0) a.vy *= -0.18;
        a.vx *= 0.86;
        if (Math.abs(a.vx) < 0.15 && Math.abs(a.vy) < 0.35) {
          a.vx = 0;
          a.vy = 0;
          a.settled = true;
        }
      }
      if (a.x < a.r) {
        a.x = a.r;
        a.vx = Math.abs(a.vx) * 0.4;
      } else if (a.x > w - a.r) {
        a.x = w - a.r;
        a.vx = -Math.abs(a.vx) * 0.4;
      }
    }
  }
}

function drawSnowFace(b) {
  snowCtx.fillStyle = "#2a3340";
  snowCtx.beginPath();
  snowCtx.arc(b.x - b.r * 0.28, b.y - b.r * 0.12, Math.max(1.4, b.r * 0.1), 0, Math.PI * 2);
  snowCtx.arc(b.x + b.r * 0.28, b.y - b.r * 0.12, Math.max(1.4, b.r * 0.1), 0, Math.PI * 2);
  snowCtx.fill();
  snowCtx.fillStyle = "#e07a4a";
  snowCtx.beginPath();
  snowCtx.moveTo(b.x, b.y + b.r * 0.02);
  snowCtx.lineTo(b.x + b.r * 0.55, b.y + b.r * 0.12);
  snowCtx.lineTo(b.x, b.y + b.r * 0.2);
  snowCtx.closePath();
  snowCtx.fill();
  snowCtx.strokeStyle = "#8a6238";
  snowCtx.lineWidth = 2;
  snowCtx.lineCap = "round";
  snowCtx.beginPath();
  snowCtx.moveTo(b.x - b.r * 0.85, b.y + b.r * 0.15);
  snowCtx.lineTo(b.x - b.r * 1.45, b.y + b.r * 0.55);
  snowCtx.moveTo(b.x + b.r * 0.85, b.y + b.r * 0.15);
  snowCtx.lineTo(b.x + b.r * 1.45, b.y + b.r * 0.55);
  snowCtx.stroke();
}

function tickSnowman() {
  if (activeTool !== "snowman" || !snowCtx || document.hidden) {
    snowRaf = 0;
    return;
  }
  const w = snowCanvas.width;
  const h = snowCanvas.height;
  const grd = snowCtx.createLinearGradient(0, 0, 0, h);
  grd.addColorStop(0, "#1a2438");
  grd.addColorStop(0.55, "#121a28");
  grd.addColorStop(1, "#0e1520");
  snowCtx.fillStyle = grd;
  snowCtx.fillRect(0, 0, w, h);
  // soft snow ground
  snowCtx.fillStyle = "rgba(232, 238, 246, 0.16)";
  snowCtx.beginPath();
  snowCtx.ellipse(w * 0.5, h - 8, w * 0.48, 22, 0, Math.PI, 0);
  snowCtx.fill();
  // flakes
  snowCtx.fillStyle = "rgba(240, 246, 255, 0.45)";
  for (let i = 0; i < 18; i++) {
    const fx = ((i * 73 + performance.now() * 0.01) % w);
    const fy = ((i * 97 + performance.now() * 0.02) % (h * 0.7));
    snowCtx.globalAlpha = 0.25 + (i % 3) * 0.15;
    snowCtx.beginPath();
    snowCtx.arc(fx, fy, 1.2, 0, Math.PI * 2);
    snowCtx.fill();
  }
  snowCtx.globalAlpha = 1;

  for (const b of snowBalls) {
    if (!b.settled) {
      b.vy += 0.32;
      b.vx *= 0.995;
      b.x += b.vx;
      b.y += b.vy;
    }
  }
  resolveSnow();

  const order = snowBalls.map((_, i) => i).sort((i, j) => snowBalls[i].y - snowBalls[j].y);
  for (const idx of order) {
    const b = snowBalls[idx];
    const g = snowCtx.createRadialGradient(
      b.x - b.r * 0.3,
      b.y - b.r * 0.35,
      b.r * 0.1,
      b.x,
      b.y,
      b.r
    );
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.55, "#e8eef6");
    g.addColorStop(1, "#c5d0de");
    snowCtx.fillStyle = g;
    snowCtx.beginPath();
    snowCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    snowCtx.fill();
    snowCtx.strokeStyle = "rgba(160, 180, 200, 0.45)";
    snowCtx.lineWidth = 1.2;
    snowCtx.stroke();
    if (b.face && snowFace) drawSnowFace(b);
  }

  snowRaf = requestAnimationFrame(tickSnowman);
}

snowCanvas?.addEventListener("pointerdown", (e) => {
  if (e.button != null && e.button !== 0) return;
  dropSnowAt(e.clientX, e.clientY);
});

snowShapesEl?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-snow-shape]");
  if (!btn) return;
  buildSnowShape(btn.dataset.snowShape);
});

document.getElementById("snowSmash")?.addEventListener("click", smashSnow);
document.getElementById("snowClear")?.addEventListener("click", () => {
  clearSnow();
  sfx(playSnow, 0.75 + Math.random() * 0.25);
  sfx(playWhoosh, 1.05 + Math.random() * 0.2);
});

/* —— 摇色子 —— */
const diceTray = document.getElementById("diceTray");
const diceStage = document.getElementById("diceStage");
const diceFx = document.getElementById("diceFx");
const diceResultEl = document.getElementById("diceResult");
const diceResultMain = document.getElementById("diceResultMain");
const diceResultSub = document.getElementById("diceResultSub");
const diceHistoryEl = document.getElementById("diceHistory");
const diceStatEl = document.getElementById("diceStat");
const diceHintEl = document.getElementById("diceHint");
const diceChargeEl = document.getElementById("diceCharge");
const diceChargeBar = document.getElementById("diceChargeBar");
const diceModesEl = document.getElementById("diceModes");
const diceRollBtn = document.getElementById("diceRollBtn");
const reduceDiceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const DICE_FACE_ROT = {
  1: "rotateX(0deg) rotateY(0deg)",
  2: "rotateX(-90deg) rotateY(0deg)",
  3: "rotateX(0deg) rotateY(-90deg)",
  4: "rotateX(0deg) rotateY(90deg)",
  5: "rotateX(90deg) rotateY(0deg)",
  6: "rotateX(0deg) rotateY(180deg)",
};

const DICE_PIP = {
  1: [5],
  2: [1, 9],
  3: [1, 5, 9],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};

/**
 * Safari / iOS / 纯 WebKit：CSS preserve-3d 色子常穿帮。
 * 改用「单面」SVG 色子：一次只显示一个点数，避免三面叠点。
 */
function isDiceFlatEngine() {
  const ua = navigator.userAgent || "";
  const vendor = navigator.vendor || "";
  if (/iP(hone|ad|od)/.test(ua)) return true;
  if (typeof window.safari !== "undefined") return true;
  if (/Safari/i.test(ua) && !/Chrome|Chromium|CriOS|Edg|Firefox|OPR|Android/i.test(ua)) return true;
  if (/Apple/i.test(vendor) && /AppleWebKit/i.test(ua) && !/Chrome|Chromium|CriOS|Edg|Firefox/i.test(ua)) {
    return true;
  }
  return false;
}
const DICE_USE_FLAT = isDiceFlatEngine();


const DICE_LINES = {
  1: ["一也挺好", "最小的也有它的位置", "重新开始的信号", "低调登场"],
  2: ["成双成对", "再等等看", "第二步刚刚好", "轻一点也行"],
  3: ["三三两两", "中等偏稳", "还有后手", "不急不躁"],
  4: ["四面开花", "够用了", "稳稳当当", "可以动一下"],
  5: ["差一步满分", "势头不错", "今天偏旺", "再来一摇？"],
  6: ["大满贯！", "今日欧气", "运气站边", "值得记一笔"],
};

const DICE_DECIDE = [
  { t: "先喝口水", s: "身体说了算" },
  { t: "出去走两步", s: "换个空气" },
  { t: "听一首歌", s: "放空三十秒" },
  { t: "先睡一觉", s: "明天再说" },
  { t: "跟朋友说一句", s: "不用很长" },
  { t: "今天就这样", s: "够了就是够了" },
  { t: "再撑五分钟", s: "然后可以停" },
  { t: "换个姿势", s: "肩膀松一下" },
  { t: "吃点东西", s: "低血糖别硬扛" },
  { t: "写一行字再扔", s: "写完就放下" },
  { t: "开窗透气", s: "风会帮你吹走一点" },
  { t: "什么都不做", s: "也算一种选择" },
];

const DICE_MOOD = [
  { t: "还行", s: "能撑，也能歇" },
  { t: "有点累", s: "允许自己慢" },
  { t: "想发疯", s: "那就去戳泡泡" },
  { t: "平静", s: "难得，留着" },
  { t: "饿了", s: "先投喂自己" },
  { t: "需要抱抱", s: "想象一下也算" },
  { t: "无聊到发光", s: "正好来摇色子" },
  { t: "隐隐冒火", s: "摇完再决定砸谁" },
  { t: "飘着", s: "脚可以踩实一点" },
  { t: "突然想笑", s: "笑一下也行" },
  { t: "迷糊", s: "喝口水再说" },
  { t: "莫名有劲", s: "趁热干一件小事" },
];

const DICE_CHAOS = [
  { t: "命运改写！", s: "刚才那一下作废，重来气质拉满" },
  { t: "今日免责", s: "这局不算，心情优先" },
  { t: "反向操作", s: "本来想做的，先别做" },
  { t: "惊喜空白", s: "什么都没有——也挺好" },
  { t: "双倍好运", s: "下一摇额外加戏" },
  { t: "冷静卡", s: "先数三下再说话" },
  { t: "传送门", s: "去呼吸页待三十秒" },
  { t: "乱码生效", s: "今天可以不讲道理" },
  { t: "彩蛋掉落", s: "你已经比刚才轻松一点了" },
  { t: "宇宙干扰", s: "结果保密，自己猜" },
  { t: "倒计时开始", s: "十秒内伸个懒腰" },
  { t: "隐藏关卡", s: "连续摇三次，解锁空虚感消失" },
];

const DICE_SKINS = ["ivory", "amber", "teal", "rose", "ink"];

let diceMode = "classic";
let diceBusy = false;
let diceCharge = 0;
let diceChargeTimer = 0;
let diceChargeActive = false;
let diceHistory = [];
let diceLastFace = 0;
let diceStreak = 0;
let diceFxTimers = [];
let diceBuilt = false;
let diceRattleSfxAt = 0;

function dicePick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function diceRand(a, b) {
  return a + Math.random() * (b - a);
}

function diceLater(fn, ms) {
  const id = setTimeout(() => {
    const i = diceFxTimers.indexOf(id);
    if (i >= 0) diceFxTimers.splice(i, 1);
    fn();
  }, ms);
  diceFxTimers.push(id);
  return id;
}

function clearDiceFxTimers() {
  while (diceFxTimers.length) clearTimeout(diceFxTimers.pop());
}

function updateDiceStat(extra = "") {
  if (!diceStatEl) return;
  const base = `已摇 ${diceTotal} 下`;
  diceStatEl.textContent = extra ? `${base} · ${extra}` : base;
}

function facePipsHtml(n) {
  const on = new Set(DICE_PIP[n] || []);
  let html = "";
  for (let i = 1; i <= 9; i++) {
    html += `<span class="pip${on.has(i) ? " is-on" : ""}"></span>`;
  }
  return html;
}

/**
 * Safari 专用：只画「一个正面」的色子。
 * 等轴测三面在 WebKit 上容易被看成「一个面上叠了好多点」。
 */
const DICE_FLAT_SKIN = {
  ivory: { face: "#e8dcc8", pip: "#1a1420", edge: "rgba(40,28,18,0.28)", gloss: "rgba(255,255,255,0.35)" },
  amber: { face: "#c9a66b", pip: "#1a1420", edge: "rgba(70,42,12,0.4)", gloss: "rgba(255,245,210,0.35)" },
  teal: { face: "#6f9e9a", pip: "#0c1414", edge: "rgba(18,48,46,0.4)", gloss: "rgba(230,255,250,0.28)" },
  rose: { face: "#d4847a", pip: "#1a1010", edge: "rgba(70,28,24,0.4)", gloss: "rgba(255,236,230,0.3)" },
  ink: { face: "#2a3444", pip: "#e8f0fa", edge: "rgba(255,255,255,0.14)", gloss: "rgba(255,255,255,0.12)" },
};

function stopFlatDieRaf(die) {
  if (die?._diceRaf) {
    cancelAnimationFrame(die._diceRaf);
    die._diceRaf = 0;
  }
}

function flatPipSvg(n, fill) {
  const on = new Set(DICE_PIP[n] || []);
  let html = "";
  for (let i = 1; i <= 9; i++) {
    if (!on.has(i)) continue;
    const col = (i - 1) % 3;
    const row = Math.floor((i - 1) / 3);
    const cx = 22 + col * 28;
    const cy = 22 + row * 28;
    html += `<circle cx="${cx}" cy="${cy}" r="7.2" fill="${fill}"/>`;
  }
  return html;
}

function setFlatDieValue(die, value) {
  const v = value > 6 ? ((value - 1) % 6) + 1 : value;
  const skin = (die.className.match(/skin-(\w+)/) || [])[1] || "ivory";
  const colors = DICE_FLAT_SKIN[skin] || DICE_FLAT_SKIN.ivory;
  const g = die.querySelector(".pips-main");
  if (g) g.innerHTML = flatPipSvg(v, colors.pip);
  die.dataset.face = String(v);
}

function makeFlatDieSvg(skin) {
  const c = DICE_FLAT_SKIN[skin] || DICE_FLAT_SKIN.ivory;
  return `<svg class="die-svg" viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="dieFaceGrad-${skin}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c.gloss}"/>
        <stop offset="42%" stop-color="rgba(255,255,255,0)"/>
        <stop offset="100%" stop-color="rgba(0,0,0,0.12)"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="92" height="92" rx="16" ry="16" fill="${c.face}" stroke="${c.edge}" stroke-width="2"/>
    <rect x="4" y="4" width="92" height="92" rx="16" ry="16" fill="url(#dieFaceGrad-${skin})"/>
    <g class="pips-main"></g>
  </svg>`;
}

function makeDieEl(skin, face = 1) {
  const die = document.createElement("div");
  if (DICE_USE_FLAT) {
    die.className = `die die--flat skin-${skin}`;
    die.innerHTML = makeFlatDieSvg(skin);
    setFlatDieValue(die, face);
    return die;
  }
  die.className = `die skin-${skin}`;
  die.innerHTML = [1, 2, 3, 4, 5, 6]
    .map((n) => `<div class="die-face face-${n}">${facePipsHtml(n)}</div>`)
    .join("");
  return die;
}

function makeDieSlot(skin, face) {
  const slot = document.createElement("div");
  slot.className = DICE_USE_FLAT ? "die-slot is-flat" : "die-slot";
  const shadow = document.createElement("div");
  shadow.className = "die-shadow";
  const pivot = document.createElement("div");
  pivot.className = "die-pivot";
  const die = makeDieEl(skin, face > 6 ? ((face - 1) % 6) + 1 : face);
  if (!DICE_USE_FLAT) {
    die.style.transform = DICE_FACE_ROT[face] || DICE_FACE_ROT[1];
  }
  pivot.appendChild(die);
  slot.append(shadow, pivot);
  return slot;
}

function diceSlots() {
  return [...(diceTray?.querySelectorAll(".die-slot") || [])];
}

function stopDieAnims(el) {
  if (!el?.getAnimations) return;
  el.getAnimations().forEach((a) => a.cancel());
}

function setDiceRattling(on) {
  diceSlots().forEach((slot) => slot.classList.toggle("is-rattling", on));
}

function buildDiceTray() {
  if (!diceTray) return;
  diceTray.replaceChildren();
  const count = diceMode === "duo" ? 2 : 1;
  for (let i = 0; i < count; i++) {
    const skin = DICE_SKINS[(diceTotal + i) % DICE_SKINS.length];
    const face = diceLastFace || 1 + i;
    diceTray.appendChild(makeDieSlot(skin, face > 6 ? ((face - 1) % 6) + 1 : face));
  }
  diceTray.dataset.count = String(count);
  diceBuilt = true;
}

function enterDiceTool() {
  // WebKit 必须走 SVG flat：托盘若仍是 CSS 3D 或旧 canvas，进工具时重建
  const wrongKind =
    (DICE_USE_FLAT &&
      (diceTray?.querySelector(".die-face") ||
        diceTray?.querySelector(".die-canvas") ||
        (diceTray?.querySelector(".die--flat") && !diceTray?.querySelector(".die-svg")))) ||
    (!DICE_USE_FLAT && diceTray?.querySelector(".die--flat"));
  if (!diceBuilt || wrongKind) buildDiceTray();
  updateDiceStat();
  renderDiceHistory();
  if (diceHintEl) {
    diceHintEl.textContent =
      diceMode === "chaos"
        ? "乱骰会乱来：改写、免责、传送……按住蓄力更炸"
        : "点色子或按空格；按住蓄力再松手，甩得更狠";
  }
}

function setDiceMode(mode) {
  if (!mode || mode === diceMode) return;
  diceMode = mode;
  diceModesEl?.querySelectorAll("[data-dice-mode]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.diceMode === mode);
  });
  buildDiceTray();
  if (diceResultMain) diceResultMain.textContent = "换了玩法，再摇一次";
  if (diceResultSub) {
    const blurbs = {
      classic: "一颗六面，点数说话",
      duo: "两颗一起，看和与对子",
      decide: "让色子替你拍板一小步",
      mood: "摇出此刻心情标签",
      chaos: "规则可选，结果任性",
    };
    diceResultSub.textContent = blurbs[mode] || "";
  }
  enterDiceTool();
}

function rollValue() {
  return 1 + Math.floor(Math.random() * 6);
}

function interpretRoll(values, power) {
  const [a, b] = values;
  const sum = values.reduce((s, n) => s + n, 0);
  let jackpot = false;
  let main = "";
  let sub = "";
  let tag = "";

  if (diceMode === "classic") {
    main = String(a);
    sub = dicePick(DICE_LINES[a]);
    jackpot = a === 6 && (power > 0.75 || Math.random() < 0.18);
    if (jackpot) sub = dicePick(["大满贯彩蛋！", "今天偏向你", "记下这一下"]);
    tag = `${a}`;
    if (a === diceLastFace) {
      diceStreak += 1;
      if (diceStreak >= 2) sub = `连出 ${diceStreak} 次 ${a} · ${sub}`;
    } else diceStreak = 1;
    diceLastFace = a;
  } else if (diceMode === "duo") {
    main = `${a} + ${b} = ${sum}`;
    if (a === b) {
      jackpot = true;
      main = `对子 ${a}`;
      sub = a === 6 ? "双六！欧气外溢" : a === 1 ? "蛇眼——低调开场" : `双胞胎 ${a}，气势整齐`;
    } else if (sum === 7) {
      sub = "幸运七，刚刚好";
    } else if (sum >= 10) {
      sub = "偏高档 · 可以大胆一点";
    } else if (sum <= 4) {
      sub = "偏低档 · 先收着点";
    } else {
      sub = dicePick(["凑合能用", "中间地带", "再摇也行"]);
    }
    if (power > 0.85 && a === 6 && b === 6) sub = "蓄力双六！这一下值得鼓掌";
    tag = `${a}+${b}`;
    diceLastFace = a;
    diceStreak = 1;
  } else if (diceMode === "decide") {
    const pick = DICE_DECIDE[(a + (b || 0) + Math.floor(Math.random() * 3)) % DICE_DECIDE.length];
    main = pick.t;
    sub = `${pick.s} · 点数 ${values.join("·")}`;
    jackpot = power > 0.8 && Math.random() < 0.25;
    if (jackpot) sub = "蓄力拍板 · " + pick.s;
    tag = pick.t.slice(0, 4);
    diceLastFace = a;
  } else if (diceMode === "mood") {
    const pick = DICE_MOOD[(a * 2 + (b || 0)) % DICE_MOOD.length];
    main = pick.t;
    sub = `${pick.s} · 色子说 ${values.join("·")}`;
    jackpot = a === 6 || (a === b && a >= 4);
    tag = pick.t.slice(0, 4);
    diceLastFace = a;
  } else {
    const pick = dicePick(DICE_CHAOS);
    main = pick.t;
    sub = `${pick.s} · 底牌 ${values.join("·")}`;
    jackpot = Math.random() < 0.35 || power > 0.7;
    if (pick.t.includes("命运") && Math.random() < 0.5) {
      const reroll = rollValue();
      values[0] = reroll;
      sub = `改写成 ${reroll} 点 · ${pick.s}`;
    }
    tag = "乱";
    diceLastFace = a;
  }

  return { main, sub, jackpot, tag, values, sum };
}

function spawnDiceSparks(jackpot) {
  if (!diceFx || reduceDiceMotion) return;
  diceFx.replaceChildren();
  const n = jackpot ? 28 : 14;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < n; i++) {
    const bit = document.createElement("span");
    const kind = jackpot && Math.random() < 0.4 ? "star" : Math.random() < 0.5 ? "dot" : "shard";
    bit.className = `dice-spark dice-spark--${kind}`;
    const ang = diceRand(0, Math.PI * 2);
    const dist = diceRand(40, jackpot ? 140 : 90);
    bit.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
    bit.style.setProperty("--dy", `${Math.sin(ang) * dist - 20}px`);
    bit.style.setProperty("--rot", `${diceRand(-180, 180)}deg`);
    bit.style.setProperty("--life", `${diceRand(0.45, 0.9)}s`);
    bit.style.left = `${diceRand(35, 65)}%`;
    bit.style.top = `${diceRand(30, 55)}%`;
    frag.appendChild(bit);
  }
  diceFx.appendChild(frag);
  diceLater(() => diceFx.replaceChildren(), 1000);
}

/** 托盘相机角；抛掷动画必须带上，否则落地后会丢 3D 朝向 */
const DICE_PIVOT_CAM = "rotateX(-30deg) rotateY(40deg)";

function animateDie(slot, value, power, delay) {
  if (!slot) return 200;
  const die = slot.querySelector(".die");
  const pivot = slot.querySelector(".die-pivot");
  const shadow = slot.querySelector(".die-shadow");
  if (!die || !pivot) return 200;

  const flat = DICE_USE_FLAT || die.classList.contains("die--flat");
  const durationMs = reduceDiceMotion ? 180 : Math.round(900 + power * 700);
  const lift = flat ? 58 + power * 70 : 42 + power * 56;
  const landX = diceRand(-22, 22);
  const spins = 3 + Math.floor(power * 4) + Math.floor(Math.random() * 2);
  const tumbleA = `rotateX(${360 * spins + diceRand(40, 140)}deg) rotateY(${360 * (spins - 1) + diceRand(20, 160)}deg) rotateZ(${diceRand(-100, 100)}deg)`;
  const tumbleB = `rotateX(${360 * spins + diceRand(160, 280)}deg) rotateY(${180 * spins + diceRand(40, 200)}deg) rotateZ(${diceRand(-70, 70)}deg)`;
  const endRot = DICE_FACE_ROT[value];
  const startRot = die.style.transform || DICE_FACE_ROT[1];
  const cam = flat ? "" : `${DICE_PIVOT_CAM} `;
  const pivotRest = `${cam}translate3d(0, 0, 0)`.trim();

  stopFlatDieRaf(die);
  stopDieAnims(die);
  stopDieAnims(pivot);
  stopDieAnims(shadow);
  slot.classList.remove("is-rattling", "is-rolling");
  // 开摇前清掉上一次的 inline / fill 残留
  if (flat) {
    die.style.transform = "";
    pivot.style.transform = "";
  } else {
    pivot.style.transform = pivotRest;
  }
  if (shadow) {
    shadow.style.transform = "translateX(-50%)";
    shadow.style.opacity = "0.55";
  }

  diceLater(() => {
    const shadowRest = "translateX(-50%) scale(1)";

    if (reduceDiceMotion) {
      settleDieFace(die, value);
      pivot.style.transform = flat ? "" : pivotRest;
      if (shadow) {
        shadow.style.transform = shadowRest;
        shadow.style.opacity = "0.55";
      }
      slot.classList.remove("is-rolling");
      return;
    }

    // Safari：单面色子 —— 抛跳 + 自旋换点（只有一面，不会叠点）
    if (flat) {
      slot.classList.add("is-rolling");
      const scramble = [1, 2, 3, 4, 5, 6].sort(() => Math.random() - 0.5);
      const t0 = performance.now();
      let lastStep = -1;
      const spinTurns = 1.25 + power * 1.5;

      const bounceY = (p) => {
        if (p < 0.2) return -lift * (p / 0.2);
        if (p < 0.4) return -lift * (1 - (p - 0.2) / 0.2);
        if (p < 0.55) return -lift * 0.38 * ((p - 0.4) / 0.15);
        if (p < 0.7) return -lift * 0.38 * (1 - (p - 0.55) / 0.15);
        if (p < 0.84) return -lift * 0.14 * ((p - 0.7) / 0.14);
        if (p < 1) return -lift * 0.14 * (1 - (p - 0.84) / 0.16);
        return 0;
      };
      const landAt = (p) => landX * Math.min(1, p * 1.05);
      const shadowScale = (p) => {
        const y = Math.abs(bounceY(p));
        return Math.max(0.42, 1 - y / (lift * 1.8));
      };

      const tick = (now) => {
        if (!die.isConnected) return;
        const p = Math.min(1, (now - t0) / durationMs);
        const x = landAt(p);
        const y = bounceY(p);
        const rot = spinTurns * 360 * (1 - Math.pow(1 - p, 1.35));
        pivot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        die.style.transform = `rotate(${rot}deg) scale(${1 + Math.sin(p * Math.PI) * 0.08})`;
        if (shadow) {
          const sc = shadowScale(p);
          shadow.style.transform = `translateX(-50%) scale(${sc})`;
          shadow.style.opacity = String(0.18 + sc * 0.35);
        }
        const step = Math.floor(p * 10);
        if (step !== lastStep && step < 10) {
          lastStep = step;
          setFlatDieValue(die, scramble[step % 6]);
        }
        if (p < 1) {
          die._diceRaf = requestAnimationFrame(tick);
        } else {
          die._diceRaf = 0;
          settleDieFace(die, value);
          pivot.style.transform = "";
          die.style.transform = "";
          if (shadow) {
            shadow.style.transform = "translateX(-50%)";
            shadow.style.opacity = "0.55";
          }
          slot.classList.remove("is-rolling");
        }
      };
      die._diceRaf = requestAnimationFrame(tick);
      return;
    }

    slot.classList.add("is-rolling");

    const pivotAnim = pivot.animate(
      [
        { transform: pivotRest, offset: 0 },
        { transform: `${cam}translate3d(${landX * 0.25}px, ${-lift}px, 0)`.trim(), offset: 0.2 },
        { transform: `${cam}translate3d(${landX * 0.55}px, 0px, 0)`.trim(), offset: 0.4 },
        { transform: `${cam}translate3d(${landX * 0.78}px, ${-lift * 0.38}px, 0)`.trim(), offset: 0.55 },
        { transform: `${cam}translate3d(${landX * 0.9}px, 0px, 0)`.trim(), offset: 0.7 },
        { transform: `${cam}translate3d(${landX}px, ${-lift * 0.14}px, 0)`.trim(), offset: 0.84 },
        { transform: `${cam}translate3d(${landX}px, 0px, 0)`.trim(), offset: 1 },
      ],
      { duration: durationMs, easing: "linear", fill: "forwards" }
    );

    const shadowAnim = shadow?.animate(
      [
        { transform: shadowRest, opacity: 0.5, offset: 0 },
        { transform: "translateX(-50%) scale(0.48)", opacity: 0.18, offset: 0.2 },
        { transform: "translateX(-50%) scale(1.12)", opacity: 0.55, offset: 0.4 },
        { transform: "translateX(-50%) scale(0.7)", opacity: 0.26, offset: 0.55 },
        { transform: "translateX(-50%) scale(1.04)", opacity: 0.5, offset: 0.7 },
        { transform: "translateX(-50%) scale(0.88)", opacity: 0.34, offset: 0.84 },
        { transform: shadowRest, opacity: 0.5, offset: 1 },
      ],
      { duration: durationMs, easing: "linear", fill: "forwards" }
    );

    const dieAnim = die.animate(
      [
        { transform: startRot, offset: 0 },
        { transform: tumbleA, offset: 0.32 },
        { transform: tumbleB, offset: 0.62 },
        { transform: endRot, offset: 1 },
      ],
      {
        duration: durationMs,
        easing: "cubic-bezier(0.12, 0.72, 0.18, 1)",
        fill: "forwards",
      }
    );

    diceLater(() => {
      // 把 WAAPI 结果写进 style 再取消，避免 fill 残留把下一摇搞变形
      try {
        pivotAnim?.commitStyles?.();
        pivotAnim?.cancel?.();
        shadowAnim?.commitStyles?.();
        shadowAnim?.cancel?.();
        dieAnim?.commitStyles?.();
        dieAnim?.cancel?.();
      } catch (_) {
        /* older WebKit */
      }
      settleDieFace(die, value);
      // 落地后仍归位到相机中心，多摇不会漂走
      pivot.style.transform = pivotRest;
      if (shadow) {
        shadow.style.transform = "translateX(-50%)";
        shadow.style.opacity = "0.55";
      }
      slot.classList.remove("is-rolling");
    }, durationMs + 16);
  }, delay);

  return delay + durationMs;
}

function showDiceResult(outcome) {
  if (!diceResultMain || !diceResultSub) return;
  diceResultEl?.classList.remove("is-pop", "is-jackpot");
  void diceResultEl?.offsetWidth;
  diceResultMain.textContent = outcome.main;
  diceResultSub.textContent = outcome.sub;
  diceResultEl?.classList.add("is-pop");
  if (outcome.jackpot) diceResultEl?.classList.add("is-jackpot");
}

function pushDiceHistory(outcome) {
  diceHistory.unshift({
    tag: outcome.tag,
    mode: diceMode,
    jackpot: outcome.jackpot,
  });
  if (diceHistory.length > 8) diceHistory.length = 8;
  renderDiceHistory();
}

function renderDiceHistory() {
  if (!diceHistoryEl) return;
  if (!diceHistory.length) {
    diceHistoryEl.innerHTML = "";
    return;
  }
  diceHistoryEl.innerHTML = diceHistory
    .map(
      (h) =>
        `<span class="dice-chip${h.jackpot ? " is-hot" : ""}" title="${h.mode}">${h.tag}</span>`
    )
    .join("");
}

function playDiceSfx(power, durationMs) {
  sfx(playWhoosh, 0.75 + power * 0.4);
  const hits = [
    { at: durationMs * 0.2, fn: () => sfx(playKnock, 1.35 + Math.random() * 0.15) },
    { at: durationMs * 0.4, fn: () => sfx(playClick) },
    { at: durationMs * 0.55, fn: () => sfx(playKnock, 1.05 + Math.random() * 0.12) },
    { at: durationMs * 0.7, fn: () => sfx(playStone) },
    { at: durationMs * 0.84, fn: () => sfx(playThud) },
  ];
  hits.forEach(({ at, fn }) => diceLater(fn, Math.max(40, at)));
  diceLater(() => sfx(playClick), durationMs * 0.95);
}

function settleDieFace(die, value) {
  if (!die || value == null) return;
  const flat = die.classList.contains("die--flat");
  stopFlatDieRaf(die);
  stopDieAnims(die);
  if (flat) {
    die.style.transform = "";
    setFlatDieValue(die, value);
  } else {
    die.style.transform = DICE_FACE_ROT[value] || DICE_FACE_ROT[1];
  }
}

function finishDiceRoll(values, power) {
  const outcome = interpretRoll(values, power);
  const slots = diceSlots();
  slots.forEach((slot, i) => {
    const die = slot.querySelector(".die");
    const pivot = slot.querySelector(".die-pivot");
    const shadow = slot.querySelector(".die-shadow");
    const flat = die?.classList.contains("die--flat");
    stopDieAnims(die);
    stopDieAnims(pivot);
    stopDieAnims(shadow);
    settleDieFace(die, outcome.values[i]);
    // 每次摇完归位，避免 translate 越漂越远 / 动画 fill 残留
    if (pivot) {
      pivot.style.transform = flat ? "" : `${DICE_PIVOT_CAM} translate3d(0, 0, 0)`;
    }
    if (shadow) {
      shadow.style.transform = "translateX(-50%)";
      shadow.style.opacity = "0.55";
    }
    slot.classList.remove("is-rolling");
  });
  showDiceResult(outcome);
  spawnDiceSparks(outcome.jackpot);
  if (outcome.jackpot) {
    sfx(playDing, 1.2);
    diceStage?.classList.add("is-jackpot-flash");
    diceLater(() => diceStage?.classList.remove("is-jackpot-flash"), 700);
  }

  diceTotal += 1;
  localStorage.setItem(DICE_KEY, String(diceTotal));
  pushDiceHistory(outcome);
  updateDiceStat(outcome.jackpot ? "彩蛋！" : outcome.tag);

  if (diceTotal % 5 === 0) {
    slots.forEach((slot, i) => {
      const die = slot.querySelector(".die");
      if (!die) return;
      const skin = DICE_SKINS[(diceTotal + i) % DICE_SKINS.length];
      const face = Number(die.dataset.face) || outcome.values[i] || 1;
      if (die.classList.contains("die--flat")) {
        die.className = `die die--flat skin-${skin}`;
        die.innerHTML = makeFlatDieSvg(skin);
        setFlatDieValue(die, face);
        die.style.transform = "";
      } else {
        die.className = `die skin-${skin}`;
        die.style.transform = DICE_FACE_ROT[face] || DICE_FACE_ROT[1];
      }
    });
  }

  diceLater(() => {
    diceBusy = false;
  }, reduceDiceMotion ? 160 : 280);
}

function rollDice(power = 0.45) {
  if (!diceTray || diceBusy) return;
  diceBusy = true;
  clearDiceFxTimers();
  setDiceRattling(false);
  const p = Math.max(0.2, Math.min(1, power));
  const count = diceMode === "duo" ? 2 : 1;
  if (diceSlots().length !== count) buildDiceTray();

  const values = Array.from({ length: count }, () => rollValue());
  const slots = diceSlots();
  diceStage?.classList.add("is-rolling");

  let settleAt = 0;
  slots.forEach((slot, i) => {
    const end = animateDie(slot, values[i], p, i * 70);
    settleAt = Math.max(settleAt, end);
  });

  const durationMs = reduceDiceMotion ? 180 : Math.round(900 + p * 700);
  playDiceSfx(p, durationMs);

  diceLater(() => {
    diceStage?.classList.remove("is-rolling");
    finishDiceRoll(values, p);
  }, settleAt + 40);
}

function startDiceCharge(e) {
  if (diceBusy || !diceStage) return;
  if (e?.pointerType === "mouse" && e.button !== 0) return;
  diceChargeActive = true;
  diceCharge = 0;
  if (diceChargeEl) diceChargeEl.hidden = false;
  if (diceChargeBar) diceChargeBar.style.width = "0%";
  const tick = () => {
    if (!diceChargeActive) return;
    diceCharge = Math.min(1, diceCharge + 0.035);
    if (diceChargeBar) diceChargeBar.style.width = `${diceCharge * 100}%`;
    const hot = diceCharge > 0.12;
    diceStage.classList.toggle("is-charging", hot);
    setDiceRattling(hot && !reduceDiceMotion);
    const now = performance.now();
    if (hot && now - diceRattleSfxAt > 90) {
      diceRattleSfxAt = now;
      sfx(playClick);
    }
    diceChargeTimer = requestAnimationFrame(tick);
  };
  cancelAnimationFrame(diceChargeTimer);
  diceChargeTimer = requestAnimationFrame(tick);
  try {
    diceStage.setPointerCapture?.(e.pointerId);
  } catch (_) {
    /* ignore */
  }
}

function endDiceCharge() {
  if (!diceChargeActive) return;
  diceChargeActive = false;
  cancelAnimationFrame(diceChargeTimer);
  diceStage?.classList.remove("is-charging");
  setDiceRattling(false);
  if (diceChargeEl) diceChargeEl.hidden = true;
  const power = 0.35 + diceCharge * 0.65;
  diceCharge = 0;
  rollDice(power);
}

diceModesEl?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-dice-mode]");
  if (!btn || diceBusy) return;
  setDiceMode(btn.dataset.diceMode);
});

diceRollBtn?.addEventListener("click", () => {
  if (diceBusy) return;
  rollDice(0.5 + Math.random() * 0.35);
});

diceStage?.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button")) return;
  startDiceCharge(e);
});

diceStage?.addEventListener("pointerup", endDiceCharge);
diceStage?.addEventListener("pointercancel", () => {
  diceChargeActive = false;
  cancelAnimationFrame(diceChargeTimer);
  diceStage?.classList.remove("is-charging");
  setDiceRattling(false);
  if (diceChargeEl) diceChargeEl.hidden = true;
  diceCharge = 0;
});

diceStage?.addEventListener("keydown", (e) => {
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    if (!diceBusy) rollDice(0.55 + Math.random() * 0.35);
  }
});

/* —— 撕保护膜 —— */
const PEEL_KEY = "pianke-peel-total";
let peelTotal = Number(localStorage.getItem(PEEL_KEY) || 0) || 0;
const peelStage = document.getElementById("peelStage");
const peelFilm = document.getElementById("peelFilm");
const peelStuck = document.getElementById("peelStuck");
const peelFlap = document.getElementById("peelFlap");
const peelLift = document.getElementById("peelLift");
const peelTab = document.getElementById("peelTab");
const peelBits = document.getElementById("peelBits");
const peelStat = document.getElementById("peelStat");
const peelHint = document.getElementById("peelHint");
const peelDust = document.getElementById("peelDust");
const peelSmudge = document.getElementById("peelSmudge");
const peelBubbles = document.getElementById("peelBubbles");
const peelModesEl = document.getElementById("peelModes");
const peelWallpaper = document.getElementById("peelWallpaper");

const PEEL_MODE_HINT = {
  classic: "从角上按住往外拽，薄膜会卷起来带走",
  sticky: "这张超粘 · 要多使点劲，可能卡好几下",
  bubble: "膜上有气泡，撕开时会啵啵破掉",
  double: "外面一层撕完还有内膜 · 再撕一次",
  chaos: "每次角、颜色、黏度都不一样 · 瞎撕也行",
};
const PEEL_DONE_LINES = {
  classic: ["撕干净了 · 屏幕亮一截", "揭下来了 · 新机感回来了", "边角都掀干净了"],
  sticky: ["终于撕下来了 · 手都酸了", "超粘也败给毅力", "胶味散了 · 舒服"],
  bubble: ["气泡全破了 · 清爽", "啵啵撕完 · 过瘾", "泡泡膜下班了"],
  double: ["外层没了 · 还有一层", "双层清掉 · 屏幕透亮", "两层都揭完了"],
  chaos: ["乱撕成功 · 方向都对", "这张也揭走了", "随缘撕完 · 也挺爽"],
};
const PEEL_STICK_HINTS = ["粘住了 · 再使点劲", "卡了一下 · 继续往外拽", "角上有点黏 · 慢慢撕开"];
const PEEL_SKINS = ["clear", "matte", "blue", "rose", "amber"];
const PEEL_CORNERS = {
  tr: {
    label: "右上角",
    stuck: (c) => `polygon(0% 0%, ${100 - c}% 0%, 100% ${c}%, 100% 100%, 0% 100%)`,
    flap: (c) => `polygon(${100 - c}% 0%, 100% 0%, 100% ${c}%)`,
    origin: (c) => `${100 - c}% 0%`,
    tab: { top: "6px", right: "-10px", left: "auto", bottom: "auto" },
    lift: { top: "0%", right: "0%", left: "auto", rot: -45 },
    drag: (dx, dy) => Math.hypot(Math.max(0, dx) * 1.15, Math.max(0, dy) * 0.85),
    fly: 1,
  },
  tl: {
    label: "左上角",
    stuck: (c) => `polygon(${c}% 0%, 100% 0%, 100% 100%, 0% 100%, 0% ${c}%)`,
    flap: (c) => `polygon(0% 0%, ${c}% 0%, 0% ${c}%)`,
    origin: (c) => `${c}% 0%`,
    tab: { top: "6px", left: "-10px", right: "auto", bottom: "auto" },
    lift: { top: "0%", left: "0%", right: "auto", rot: 45 },
    drag: (dx, dy) => Math.hypot(Math.max(0, -dx) * 1.15, Math.max(0, dy) * 0.85),
    fly: -1,
  },
  br: {
    label: "右下角",
    stuck: (c) => `polygon(0% 0%, 100% 0%, 100% ${100 - c}%, ${100 - c}% 100%, 0% 100%)`,
    flap: (c) => `polygon(100% ${100 - c}%, 100% 100%, ${100 - c}% 100%)`,
    origin: (c) => `100% ${100 - c}%`,
    tab: { bottom: "6px", right: "-10px", left: "auto", top: "auto" },
    lift: { bottom: "0%", right: "0%", top: "auto", left: "auto", rot: 45 },
    drag: (dx, dy) => Math.hypot(Math.max(0, dx) * 1.15, Math.max(0, -dy) * 0.85),
    fly: 1,
  },
};

let peelMode = "classic";
let peelCorner = "tr";
let peelSkin = "clear";
let peelLayer = 0; // 0 outer, 1 inner (double)
let peelProgress = 0;
let peelDragging = false;
let peelStartX = 0;
let peelStartY = 0;
let peelDone = false;
let peelLastSfx = 0;
let peelStickPoints = [];
let peelStickIdx = 0;
let peelStickHold = 0;
let peelSpringTimer = 0;
let peelBubblePopped = 0;

function peelCornerCfg() {
  return PEEL_CORNERS[peelCorner] || PEEL_CORNERS.tr;
}

function updatePeelStat(extra = "") {
  if (!peelStat) return;
  const base = `已撕 ${peelTotal} 张`;
  peelStat.textContent = extra ? `${base} · ${extra}` : base;
}

function pickPeelSetup() {
  if (peelMode === "chaos") {
    const keys = Object.keys(PEEL_CORNERS);
    peelCorner = keys[Math.floor(Math.random() * keys.length)];
    peelSkin = PEEL_SKINS[Math.floor(Math.random() * PEEL_SKINS.length)];
  } else if (peelMode === "bubble") {
    peelCorner = Math.random() > 0.5 ? "tr" : "tl";
    peelSkin = "clear";
  } else if (peelMode === "sticky") {
    peelCorner = "tr";
    peelSkin = "matte";
  } else if (peelMode === "double") {
    peelCorner = peelLayer === 0 ? "tr" : "tl";
    peelSkin = peelLayer === 0 ? "blue" : "clear";
  } else {
    peelCorner = "tr";
    peelSkin = "clear";
  }

  if (peelMode === "sticky") {
    peelStickPoints = [0.16 + Math.random() * 0.06, 0.42 + Math.random() * 0.08, 0.68 + Math.random() * 0.08];
  } else if (peelMode === "chaos") {
    peelStickPoints = [0.2 + Math.random() * 0.2, 0.55 + Math.random() * 0.2].filter(() => Math.random() > 0.25);
    if (!peelStickPoints.length) peelStickPoints = [0.35];
  } else {
    peelStickPoints = [0.2 + Math.random() * 0.16];
  }
  peelStickIdx = 0;
  peelStickHold = 0;
  peelBubblePopped = 0;
}

function buildPeelBubbles() {
  if (!peelBubbles) return;
  peelBubbles.innerHTML = "";
  const show = peelMode === "bubble";
  peelBubbles.hidden = !show;
  if (!show) return;
  const n = 10 + Math.floor(Math.random() * 6);
  for (let i = 0; i < n; i++) {
    const b = document.createElement("span");
    b.className = "peel-bubble";
    const x = 12 + Math.random() * 70;
    const y = 12 + Math.random() * 70;
    b.style.left = `${x}%`;
    b.style.top = `${y}%`;
    b.style.width = `${10 + Math.random() * 14}px`;
    b.dataset.threshold = String(0.12 + (x + y) / 280);
    peelBubbles.appendChild(b);
  }
}

function popPeelBubbles(p) {
  if (peelMode !== "bubble" || !peelBubbles) return;
  peelBubbles.querySelectorAll(".peel-bubble:not(.is-pop)").forEach((b) => {
    if (p >= Number(b.dataset.threshold || 1)) {
      b.classList.add("is-pop");
      peelBubblePopped += 1;
      sfx(playClick, 0.95 + Math.random() * 0.3);
    }
  });
}

function applyPeelSkin() {
  peelStuck?.classList.remove("skin-clear", "skin-matte", "skin-blue", "skin-rose", "skin-amber");
  peelFlap?.classList.remove("skin-clear", "skin-matte", "skin-blue", "skin-rose", "skin-amber");
  const cls = `skin-${peelSkin}`;
  peelStuck?.classList.add(cls);
  peelFlap?.classList.add(cls);
  if (peelStage) {
    peelStage.dataset.corner = peelCorner;
    peelStage.dataset.mode = peelMode;
    peelStage.dataset.layer = String(peelLayer);
  }
  if (peelTab) {
    peelTab.textContent = peelMode === "double" && peelLayer === 0 ? "外" : peelMode === "double" ? "内" : "撕";
  }
}

function applyPeelVisual(p) {
  const clamped = Math.max(0, Math.min(1, p));
  peelProgress = clamped;
  if (!peelStuck || !peelFlap) return;
  const cfg = peelCornerCfg();
  const cut = Math.max(0.01, clamped * 100);
  const sign = cfg.fly;

  peelStuck.style.clipPath = cfg.stuck(cut);
  peelStuck.style.opacity = clamped > 0.98 ? "0" : "1";
  peelStuck.style.boxShadow =
    clamped > 0.03 && clamped < 0.97
      ? `inset ${sign * (-6 - clamped * 10)}px ${6 + clamped * 8}px ${10 + clamped * 14}px rgba(0,0,0,${0.18 + clamped * 0.2})`
      : "";

  const on = clamped > 0.03;
  peelFlap.classList.toggle("is-on", on && !peelFlap.classList.contains("is-fly"));
  if (on) {
    const rot = sign * (-8 - clamped * 64);
    const yaw = sign * (-24 - clamped * 96);
    const roll = sign * clamped * 18;
    const liftZ = 12 + clamped * 48;
    peelFlap.style.inset = "0";
    peelFlap.style.width = "100%";
    peelFlap.style.height = "100%";
    peelFlap.style.borderRadius = "22px";
    peelFlap.style.clipPath = cfg.flap(cut);
    peelFlap.style.transformOrigin = cfg.origin(cut);
    peelFlap.style.transform = `translate3d(${sign * clamped * 6}%, ${-clamped * 14}%, ${liftZ}px) rotate(${rot}deg) rotateY(${yaw}deg) rotateZ(${roll}deg)`;
  }

  if (peelLift) {
    const show = clamped > 0.04 && clamped < 0.96;
    peelLift.style.opacity = show ? String(0.4 + clamped * 0.5) : "0";
    peelLift.style.width = "3px";
    peelLift.style.height = `${Math.min(78, 18 + cut * 0.55)}%`;
    Object.assign(peelLift.style, {
      top: cfg.lift.top || "auto",
      right: cfg.lift.right || "auto",
      left: cfg.lift.left || "auto",
      bottom: cfg.lift.bottom || "auto",
      transformOrigin: peelCorner === "tl" ? "top left" : peelCorner === "br" ? "bottom right" : "top right",
    });
    peelLift.style.transform = `rotate(${cfg.lift.rot}deg)`;
  }

  if (peelTab) {
    Object.assign(peelTab.style, cfg.tab);
    const fold = 8 + clamped * 90;
    const up = 4 + clamped * 70;
    peelTab.style.transform = `translate(${sign * fold}px, ${peelCorner.startsWith("b") ? up : -up}px) rotate(${sign * clamped * -55}deg) scale(${1 + clamped * 0.12})`;
    peelTab.style.opacity = clamped > 0.9 ? "0" : "1";
    peelTab.classList.toggle("is-pulse", clamped < 0.04 && !peelDone);
  }

  popPeelBubbles(clamped);

  const atStick =
    peelStickIdx < peelStickPoints.length &&
    clamped >= peelStickPoints[peelStickIdx] - 0.04 &&
    clamped <= peelStickPoints[peelStickIdx] + 0.1;
  peelStage?.classList.toggle("is-sticky", atStick && peelDragging);
  peelStage?.classList.toggle("is-peeling", clamped > 0.02 && clamped < 0.98);
  peelStage?.classList.toggle("is-cleared", clamped >= 0.98 && !(peelMode === "double" && peelLayer === 0));
}

function spawnPeelBits(strong = false) {
  if (!peelBits) return;
  const n = strong ? 16 : 10;
  const cfg = peelCornerCfg();
  for (let i = 0; i < n; i++) {
    const bit = document.createElement("span");
    bit.className = `peel-bit${i === 0 && strong ? " is-crumb" : ""}`;
    bit.style.left = `${peelCorner.includes("l") ? 12 + Math.random() * 36 : 48 + Math.random() * 36}%`;
    bit.style.top = `${peelCorner.startsWith("b") ? 48 + Math.random() * 36 : 12 + Math.random() * 36}%`;
    bit.style.setProperty("--dx", `${(cfg.fly * (40 + Math.random() * 120)).toFixed(1)}px`);
    bit.style.setProperty("--dy", `${((peelCorner.startsWith("b") ? 1 : -1) * (50 + Math.random() * 90)).toFixed(1)}px`);
    bit.style.setProperty("--rot", `${(Math.random() * 240 - 120).toFixed(1)}deg`);
    peelBits.appendChild(bit);
    bit.addEventListener("animationend", () => bit.remove(), { once: true });
  }
}

function finishPeel() {
  if (peelDone) return;
  peelDone = true;
  peelDragging = false;
  peelProgress = 1;
  applyPeelVisual(1);
  peelFlap?.classList.add("is-fly");
  peelTotal += 1;
  localStorage.setItem(PEEL_KEY, String(peelTotal));

  const moreLayer = peelMode === "double" && peelLayer === 0;
  spawnPeelBits(true);
  sfx(playPeel, 1.25);
  sfx(playWhoosh, 1.15);

  if (moreLayer) {
    updatePeelStat("外层没了");
    if (peelHint) peelHint.textContent = "外层撕掉了 · 内膜还在，再撕一次";
    if (peelSmudge) peelSmudge.classList.add("is-on");
    setTimeout(() => {
      peelLayer = 1;
      resetPeel(true, true);
      if (peelHint) peelHint.textContent = "内膜更薄 · 从另一角继续拽";
    }, 520);
    return;
  }

  const lines = PEEL_DONE_LINES[peelMode] || PEEL_DONE_LINES.classic;
  if (peelHint) peelHint.textContent = lines[Math.floor(Math.random() * lines.length)];
  if (peelDust) peelDust.style.opacity = "";
  if (peelSmudge) peelSmudge.classList.remove("is-on");
  const extra =
    peelMode === "bubble" && peelBubblePopped
      ? `破了 ${peelBubblePopped} 个泡`
      : peelMode === "sticky"
        ? "超粘战胜"
        : "";
  updatePeelStat(extra);
  peelLayer = 0;
}

function resetPeel(silent, keepLayer = false) {
  cancelAnimationFrame(peelSpringTimer);
  peelDone = false;
  peelProgress = 0;
  peelDragging = false;
  if (!keepLayer) peelLayer = 0;
  pickPeelSetup();
  applyPeelSkin();
  buildPeelBubbles();
  peelFlap?.classList.remove("is-fly", "is-on");
  if (peelFlap) peelFlap.style.cssText = "";
  if (peelStuck) {
    peelStuck.style.clipPath = "";
    peelStuck.style.opacity = "";
    peelStuck.style.boxShadow = "";
  }
  if (peelLift) peelLift.style.cssText = "";
  if (peelTab) peelTab.style.cssText = "";
  applyPeelVisual(0);
  if (peelBits) peelBits.innerHTML = "";
  const hint = PEEL_MODE_HINT[peelMode] || PEEL_MODE_HINT.classic;
  if (peelHint) {
    peelHint.textContent =
      peelMode === "chaos" ? `${hint} · 这次从${peelCornerCfg().label}` : hint;
  }
  peelStage?.classList.remove("is-cleared", "is-peeling", "is-sticky");
  peelTab?.classList.add("is-pulse");
  if (peelDust) peelDust.style.opacity = "0";
  if (peelSmudge && !keepLayer) peelSmudge.classList.remove("is-on");
  if (peelWallpaper) peelWallpaper.style.filter = "";
  if (!silent) sfx(playClick, 0.9);
  updatePeelStat(peelMode === "double" ? (peelLayer ? "内膜" : "外层") : "");
}

function peelResist(raw) {
  let p = raw;
  const startMul = peelMode === "sticky" ? 0.38 : peelMode === "chaos" ? 0.48 : 0.55;
  if (p < 0.12) p *= startMul;

  while (peelStickIdx < peelStickPoints.length && p >= peelStickPoints[peelStickIdx]) {
    const need = peelMode === "sticky" ? 0.28 : 0.16;
    peelStickHold += 0.016;
    if (peelStickHold < need) {
      p = peelStickPoints[peelStickIdx] + (p - peelStickPoints[peelStickIdx]) * 0.12;
      if (peelHint && peelDragging) {
        peelHint.textContent = PEEL_STICK_HINTS[peelStickIdx % PEEL_STICK_HINTS.length];
      }
      break;
    }
    peelStickIdx += 1;
    peelStickHold = 0;
    if (peelHint) peelHint.textContent = peelStickIdx < peelStickPoints.length ? "又撕开一点 · 继续" : "撕开了 · 拽到底";
    sfx(playPeel, 1.05);
  }
  return Math.min(1, p);
}

function setPeelMode(mode) {
  if (!mode || mode === peelMode) return;
  peelMode = mode;
  peelLayer = 0;
  peelModesEl?.querySelectorAll("[data-peel-mode]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.peelMode === mode);
  });
  resetPeel(false);
}

peelStage?.addEventListener("pointerdown", (e) => {
  if (peelDone || e.target.closest("button")) return;
  cancelAnimationFrame(peelSpringTimer);
  peelDragging = true;
  peelStartX = e.clientX;
  peelStartY = e.clientY;
  peelTab?.classList.remove("is-pulse");
  peelStage.setPointerCapture?.(e.pointerId);
  sfx(playPeel, 0.65);
});

peelStage?.addEventListener("pointermove", (e) => {
  if (!peelDragging || peelDone) return;
  const dx = e.clientX - peelStartX;
  const dy = peelStartY - e.clientY;
  const distNeed = peelMode === "sticky" ? 320 : peelMode === "bubble" ? 240 : 260;
  const raw = peelCornerCfg().drag(dx, dy) / distNeed;
  const next = peelResist(raw);
  if (next > peelProgress + 0.008) {
    applyPeelVisual(next);
    const now = performance.now();
    if (now - peelLastSfx > 55) {
      peelLastSfx = now;
      sfx(playPeel, 0.65 + next * 0.55);
    }
  }
  if (peelProgress >= 0.96) finishPeel();
});

function endPeelDrag() {
  if (!peelDragging) return;
  peelDragging = false;
  peelStage?.classList.remove("is-sticky");
  const finishAt = peelMode === "sticky" ? 0.88 : 0.82;
  if (peelProgress >= finishAt) finishPeel();
  else if (peelProgress > 0.04 && peelProgress < finishAt) {
    const from = peelProgress;
    const back = Math.max(0.02, from * (peelMode === "sticky" ? 0.55 : 0.42));
    const t0 = performance.now();
    const dur = 280;
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      const eased = 1 - (1 - t) * (1 - t);
      applyPeelVisual(from + (back - from) * eased);
      if (t < 1) peelSpringTimer = requestAnimationFrame(tick);
      else if (peelHint) peelHint.textContent = "没撕完会弹回去 · 再从角上拽";
    };
    peelSpringTimer = requestAnimationFrame(tick);
    sfx(playWhoosh, 0.55);
  } else {
    peelTab?.classList.add("is-pulse");
  }
}

peelStage?.addEventListener("pointerup", endPeelDrag);
peelStage?.addEventListener("pointercancel", endPeelDrag);
document.getElementById("peelReset")?.addEventListener("click", () => {
  peelLayer = 0;
  resetPeel(false);
});
peelModesEl?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-peel-mode]");
  if (btn) setPeelMode(btn.dataset.peelMode);
});
pickPeelSetup();
applyPeelSkin();
buildPeelBubbles();
updatePeelStat();
if (peelTab) peelTab.classList.add("is-pulse");

/* —— 砸冰块 —— */
const ICE_KEY = "pianke-ice-total";
let iceTotal = Number(localStorage.getItem(ICE_KEY) || 0) || 0;
let iceCombo = 0;
let iceComboTimer = 0;
const iceBoard = document.getElementById("iceBoard");
const iceStat = document.getElementById("iceStat");
const iceHint = document.getElementById("iceHint");
const ICE_TONES = [
  { h: 198, s: 55, l: 72 },
  { h: 210, s: 48, l: 68 },
  { h: 185, s: 42, l: 70 },
  { h: 220, s: 40, l: 74 },
  { h: 175, s: 50, l: 68 },
];
function updateIceStat() {
  if (!iceStat) return;
  iceStat.textContent = iceCombo >= 2 ? `砸碎 ${iceTotal} · 连击 ×${iceCombo}` : `砸碎 ${iceTotal}`;
}

function bumpIceCombo() {
  clearTimeout(iceComboTimer);
  iceCombo += 1;
  updateIceStat();
  if (iceCombo >= 3 && iceHint) {
    iceHint.textContent =
      iceCombo >= 8 ? `冰爆连击 ×${iceCombo}！` : iceCombo >= 5 ? `连砸 ×${iceCombo}` : `连击 ×${iceCombo}`;
  }
  if (iceCombo === 5 || iceCombo === 8) {
    iceBoard?.classList.add("is-combo-flash");
    setTimeout(() => iceBoard?.classList.remove("is-combo-flash"), 450);
  }
  iceComboTimer = setTimeout(() => {
    iceCombo = 0;
    updateIceStat();
    if (iceHint) iceHint.textContent = "先敲霜，再裂开，再砸碎";
  }, 900);
}

function spawnIceMist(cube, count = 5) {
  const rect = cube.getBoundingClientRect();
  const host = iceBoard.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const mist = document.createElement("span");
    mist.className = "ice-mist";
    const ox = rect.left - host.left + rect.width * (0.2 + Math.random() * 0.6);
    const oy = rect.top - host.top + rect.height * (0.2 + Math.random() * 0.6);
    mist.style.left = `${ox}px`;
    mist.style.top = `${oy}px`;
    mist.style.setProperty("--mx", `${(Math.random() * 36 - 18).toFixed(1)}px`);
    mist.style.setProperty("--my", `${(-18 - Math.random() * 28).toFixed(1)}px`);
    mist.style.setProperty("--ms", `${(0.55 + Math.random() * 0.45).toFixed(2)}`);
    iceBoard.appendChild(mist);
    mist.addEventListener("animationend", () => mist.remove(), { once: true });
  }
}

function spawnIceDrips(cube, count = 3) {
  const rect = cube.getBoundingClientRect();
  const host = iceBoard.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const drip = document.createElement("span");
    drip.className = "ice-drip";
    drip.style.left = `${rect.left - host.left + rect.width * (0.25 + Math.random() * 0.5)}px`;
    drip.style.top = `${rect.top - host.top + rect.height * 0.72}px`;
    drip.style.setProperty("--dy", `${(18 + Math.random() * 22).toFixed(1)}px`);
    iceBoard.appendChild(drip);
    drip.addEventListener("animationend", () => drip.remove(), { once: true });
  }
}

function spawnIceShards(cube, x, y, power = 1) {
  const rect = cube.getBoundingClientRect();
  const cx = x ?? rect.left + rect.width / 2;
  const cy = y ?? rect.top + rect.height / 2;
  const host = iceBoard.getBoundingClientRect();
  const big = cube.classList.contains("is-big");
  const count = Math.round((big ? 14 : 9) * power) + ((Math.random() * 4) | 0);
  const iceColor = cube.style.getPropertyValue("--ice");
  for (let i = 0; i < count; i++) {
    const shard = document.createElement("span");
    const bright = Math.random() > 0.65;
    shard.className = "ice-shard" + (bright ? " is-bright" : "");
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const dist = (26 + Math.random() * (big ? 68 : 48)) * power;
    const w = 5 + Math.random() * (big ? 14 : 10);
    const h = 7 + Math.random() * (big ? 16 : 12);
    shard.style.left = `${cx - host.left}px`;
    shard.style.top = `${cy - host.top}px`;
    shard.style.width = `${w.toFixed(1)}px`;
    shard.style.height = `${h.toFixed(1)}px`;
    shard.style.setProperty("--sx", `${(Math.cos(ang) * dist).toFixed(1)}px`);
    shard.style.setProperty("--sy", `${(Math.sin(ang) * dist + 16 + Math.random() * 28).toFixed(1)}px`);
    shard.style.setProperty("--rot", `${(Math.random() * 320 - 160).toFixed(0)}deg`);
    shard.style.setProperty("--sdur", `${(0.45 + Math.random() * 0.4).toFixed(2)}s`);
    shard.style.background = iceColor;
    shard.style.clipPath = [
      "polygon(50% 0%, 100% 35%, 70% 100%, 0% 60%)",
      "polygon(20% 0%, 100% 20%, 80% 100%, 0% 70%)",
      "polygon(40% 0%, 100% 0%, 60% 100%, 0% 80%)",
      "polygon(10% 10%, 90% 0%, 100% 70%, 20% 100%)",
    ][i % 4];
    iceBoard.appendChild(shard);
    shard.addEventListener("animationend", () => shard.remove(), { once: true });
  }
  for (let i = 0; i < Math.round(6 * power); i++) {
    const spark = document.createElement("span");
    spark.className = "ice-spark";
    const ang = Math.random() * Math.PI * 2;
    const dist = 18 + Math.random() * 40;
    spark.style.left = `${cx - host.left}px`;
    spark.style.top = `${cy - host.top}px`;
    spark.style.setProperty("--sx", `${(Math.cos(ang) * dist).toFixed(1)}px`);
    spark.style.setProperty("--sy", `${(Math.sin(ang) * dist - 8).toFixed(1)}px`);
    iceBoard.appendChild(spark);
    spark.addEventListener("animationend", () => spark.remove(), { once: true });
  }
}

function nudgeIceNeighbors(cube) {
  const cubes = [...iceBoard.querySelectorAll(".ice-cube:not(.is-shatter)")];
  const idx = cubes.indexOf(cube);
  if (idx < 0) return;
  const cols = getComputedStyle(iceBoard).gridTemplateColumns.split(" ").length || 4;
  for (const j of [idx - 1, idx + 1, idx - cols, idx + cols]) {
    const n = cubes[j];
    if (!n || n.dataset.state === "gone") continue;
    if (Math.abs((j % cols) - (idx % cols)) > 1) continue;
    n.classList.add("is-nudge");
    setTimeout(() => n.classList.remove("is-nudge"), 280);
    // chance to progress neighbor one stage (chain reaction)
    if (Math.random() < 0.38 && n.dataset.state !== "deep") {
      setTimeout(() => advanceIceCube(n, null, null, true), 60 + Math.random() * 80);
    }
  }
}

function advanceIceCube(cube, x, y, fromChain = false) {
  if (!cube || cube.dataset.state === "gone") return;
  const state = cube.dataset.state;
  if (state === "frosted") {
    cube.dataset.state = "intact";
    cube.classList.add("is-thawed", "is-hit");
    spawnIceMist(cube, 4);
    spawnIceDrips(cube, 2 + ((Math.random() * 2) | 0));
    sfx(playIce, 0.55 + Math.random() * 0.2, false);
    setTimeout(() => cube.classList.remove("is-hit"), 200);
  } else if (state === "intact") {
    cube.dataset.state = "cracked";
    cube.classList.add("is-cracked", "is-hit");
    // vary crack angles per cube
    cube.style.setProperty("--crack-a", `${(18 + Math.random() * 28).toFixed(0)}deg`);
    cube.style.setProperty("--crack-b", `${(-55 + Math.random() * 30).toFixed(0)}deg`);
    spawnIceMist(cube, 3);
    spawnIceDrips(cube, 1);
    sfx(playIce, 0.7 + Math.random() * 0.2, false);
    setTimeout(() => cube.classList.remove("is-hit"), 200);
  } else if (state === "cracked") {
    // big / thick cubes need a deeper crack first
    if (cube.dataset.thick === "1") {
      cube.dataset.state = "deep";
      cube.classList.add("is-deep", "is-hit");
      spawnIceMist(cube, 5);
      spawnIceDrips(cube, 3);
      sfx(playIce, 0.82 + Math.random() * 0.2, false);
      setTimeout(() => cube.classList.remove("is-hit"), 200);
    } else {
      shatterIceCube(cube, x, y, fromChain);
    }
  } else if (state === "deep") {
    shatterIceCube(cube, x, y, fromChain);
  }
}

function shatterIceCube(cube, x, y, fromChain = false) {
  if (cube.dataset.state === "gone") return;
  cube.dataset.state = "gone";
  cube.classList.add("is-shatter");
  const big = cube.classList.contains("is-big");
  const power = big ? 1.35 : 1;
  spawnIceShards(cube, x, y, power);
  spawnIceMist(cube, big ? 8 : 5);
  sfx(playIce, (big ? 1.05 : 0.9) + Math.random() * 0.25, true);
  if (big || iceCombo >= 4) sfx(playClick, 1.1 + Math.random() * 0.15);
  iceTotal += 1;
  localStorage.setItem(ICE_KEY, String(iceTotal));
  if (!fromChain) bumpIceCombo();
  else updateIceStat();
  nudgeIceNeighbors(cube);
  setTimeout(() => cube.remove(), 300);
}

function buildIce() {
  if (!iceBoard) return;
  iceBoard.innerHTML = "";
  iceBoard.classList.remove("is-rattling");
  iceCombo = 0;
  const n = window.matchMedia("(min-width: 700px)").matches ? 16 : 12;
  for (let i = 0; i < n; i++) {
    const cube = document.createElement("button");
    cube.type = "button";
    const tone = ICE_TONES[(Math.random() * ICE_TONES.length) | 0];
    const big = Math.random() < 0.14;
    const thick = big || Math.random() < 0.18;
    cube.className = `ice-cube is-frosted${big ? " is-big" : ""}${thick ? " is-thick" : ""}`;
    cube.dataset.state = "frosted";
    cube.dataset.thick = thick ? "1" : "0";
    cube.style.setProperty("--ice", `hsl(${tone.h} ${tone.s}% ${tone.l}%)`);
    cube.style.setProperty("--ice-deep", `hsl(${tone.h} ${tone.s + 8}% ${tone.l - 18}%)`);
    cube.style.setProperty("--tilt", `${(Math.random() * 6 - 3).toFixed(1)}deg`);
    cube.setAttribute("aria-label", big ? "大冰块" : thick ? "厚冰块" : "冰块");
    const frost = document.createElement("span");
    frost.className = "ice-frost";
    frost.setAttribute("aria-hidden", "true");
    cube.appendChild(frost);
    cube.addEventListener("click", (e) => {
      advanceIceCube(cube, e.clientX, e.clientY, false);
    });
    iceBoard.appendChild(cube);
  }
  if (iceHint) iceHint.textContent = "先敲霜，再裂开，再砸碎";
  updateIceStat();
}

function smashAllIce() {
  if (!iceBoard) return;
  const cubes = [...iceBoard.querySelectorAll(".ice-cube:not(.is-shatter)")];
  iceBoard.classList.add("is-rattling");
  cubes.forEach((cube, i) => {
    setTimeout(() => {
      // fast-forward stages then shatter
      cube.dataset.state = "deep";
      cube.classList.add("is-thawed", "is-cracked", "is-deep");
      setTimeout(() => shatterIceCube(cube), 70);
    }, i * 40);
  });
  setTimeout(() => iceBoard.classList.remove("is-rattling"), cubes.length * 40 + 420);
}

document.getElementById("iceReset")?.addEventListener("click", buildIce);
document.getElementById("iceSmashAll")?.addEventListener("click", smashAllIce);

/* —— 多米诺 —— */
const DOMINO_KEY = "pianke-domino-total";
let dominoTotal = Number(localStorage.getItem(DOMINO_KEY) || 0) || 0;
let dominoCount = 14;
let dominoBusy = false;
let dominoChain = 0;
let dominoPending = 0;
let dominoLayout = "row";
const dominoRow = document.getElementById("dominoRow");
const dominoStat = document.getElementById("dominoStat");
const dominoStage = document.getElementById("dominoStage");
const dominoFx = document.getElementById("dominoFx");
const dominoHint = document.getElementById("dominoHint");
const DOMINO_COLORS = ["#e8e0d0", "#c9a66b", "#6f9e9a", "#7a9fc4", "#d4847a", "#e0b45a", "#a78bb8"];
const DOMINO_LAYOUT_HINT = {
  row: "横排 · 点左往左倒，点中双向",
  col: "竖排 · 点上往上倒，点中双向",
  circle: "转圈 · 点一下沿环推倒，偶有甩一圈",
  tri: "三角 · 沿三边连锁",
  square: "四方 · 沿四边连锁",
  diag: "斜排 · 顺着斜线推",
  arc: "弯弧 · 从弧上推开",
  zig: "折线 · 一折一折倒下去",
};

function updateDominoStat() {
  if (!dominoStat) return;
  dominoStat.textContent =
    dominoChain >= 3 ? `倒下 ${dominoTotal} · 连锁 ×${dominoChain}` : `倒下 ${dominoTotal}`;
}

function dominoHintDefault() {
  return DOMINO_LAYOUT_HINT[dominoLayout] || "点牌连锁推倒";
}

function spawnDominoFx(tile, dir, style) {
  const hostEl = dominoFx || dominoStage;
  if (!hostEl || !dominoStage) return;
  const rect = tile.getBoundingClientRect();
  const host = dominoStage.getBoundingClientRect();
  const cx = rect.left - host.left + rect.width * 0.5;
  const cy = rect.top - host.top + rect.height * 0.72;
  const side = dir < 0 ? -1 : 1;
  const fill = getComputedStyle(tile).getPropertyValue("--c").trim() || "#e8e0d0";
  const n = style === "spin" ? 8 : style === "spark" ? 6 : 4;
  for (let i = 0; i < n; i++) {
    const dust = document.createElement("span");
    dust.className = `domino-dust${style === "spark" ? " is-spark" : ""}${style === "spin" ? " is-spinbit" : ""}`;
    dust.style.left = `${cx + side * 4}px`;
    dust.style.top = `${cy + 8}px`;
    dust.style.background = fill;
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.4;
    const dist = 10 + Math.random() * (style === "spin" ? 34 : 20);
    dust.style.setProperty("--dx", `${(Math.cos(ang) * dist * (style === "spin" ? 1 : side * 0.35 + 0.8)).toFixed(1)}px`);
    dust.style.setProperty("--dy", `${(Math.sin(ang) * dist * 0.7 - 8 - Math.random() * 12).toFixed(1)}px`);
    hostEl.appendChild(dust);
    dust.addEventListener("animationend", () => dust.remove(), { once: true });
  }
  const ring = document.createElement("span");
  ring.className = `domino-ring${style === "spin" ? " is-spin" : ""}`;
  ring.style.left = `${cx}px`;
  ring.style.top = `${cy}px`;
  ring.style.borderColor = fill;
  hostEl.appendChild(ring);
  ring.addEventListener("animationend", () => ring.remove(), { once: true });
  if (style === "spin" || (style === "spark" && Math.random() < 0.5)) {
    const streak = document.createElement("span");
    streak.className = "domino-streak";
    streak.style.left = `${cx}px`;
    streak.style.top = `${cy}px`;
    streak.style.setProperty("--rot", `${(side * (35 + Math.random() * 40)).toFixed(0)}deg`);
    streak.style.background = fill;
    hostEl.appendChild(streak);
    streak.addEventListener("animationend", () => streak.remove(), { once: true });
  }
}

function finishDominoChain(chainLen) {
  dominoPending = Math.max(0, dominoPending - 1);
  if (dominoPending > 0) return;
  dominoBusy = false;
  if (chainLen >= 5) {
    sfx(playThud, 0.75 + Math.min(0.4, chainLen * 0.03));
    dominoStage?.classList.add("is-crash");
    setTimeout(() => dominoStage?.classList.remove("is-crash"), 420);
  }
  if (chainLen >= 8) {
    sfx(playClick, 1.15);
    dominoStage?.classList.add("is-flash");
    setTimeout(() => dominoStage?.classList.remove("is-flash"), 380);
  }
  if (dominoHint) {
    dominoHint.textContent =
      chainLen >= 12 ? `全倒！连锁 ×${chainLen}` : chainLen >= 6 ? `漂亮 · 连锁 ×${chainLen}` : dominoHintDefault();
  }
  setTimeout(() => {
    dominoChain = 0;
    updateDominoStat();
    if (dominoHint && chainLen < 6) dominoHint.textContent = dominoHintDefault();
  }, 1200);
}

function tipClassFor(dir, style, layout) {
  if (style === "spin") return "tip-spin";
  if (style === "out") return "tip-out";
  if (layout === "col") return dir < 0 ? "tip-up" : "tip-down";
  return dir < 0 ? "tip-left" : "tip-right";
}

function tipDominoAt(index, dir, depth = 0, style = "fall") {
  if (!dominoRow) return;
  const tiles = [...dominoRow.querySelectorAll(".domino-tile")];
  const tile = tiles[index];
  if (!tile || tile.classList.contains("is-down") || tile.classList.contains("is-wobble")) {
    if (depth === 0) finishDominoChain(0);
    return;
  }

  const stubborn = tile.dataset.stubborn === "1" && depth === 0;
  if (stubborn) {
    tile.classList.add("is-wobble");
    sfx(playDomino, 0.55 + Math.random() * 0.15);
    setTimeout(() => {
      tile.classList.remove("is-wobble");
      tile.dataset.stubborn = "0";
      tipDominoAt(index, dir, depth + 1, style);
    }, 280 + Math.random() * 120);
    return;
  }

  let tipStyle = style;
  if (depth === 0 && Math.random() < 0.14) tipStyle = "spin";
  else if (dominoLayout === "circle" && Math.random() < 0.22) tipStyle = "out";
  else if (depth > 0 && Math.random() < 0.12) tipStyle = "spark";

  const tipCls = tipClassFor(dir, tipStyle === "spark" ? "fall" : tipStyle, dominoLayout);
  tile.classList.add("is-down", tipCls);
  if (tipStyle === "spark") tile.classList.add("is-spark-tip");
  if (depth > 4) tile.classList.add("is-fast");
  const tall = tile.classList.contains("is-tall");
  const pitch = 0.75 + Math.min(0.55, depth * 0.04) + Math.random() * 0.12;
  sfx(playDomino, tipStyle === "spin" ? pitch * 0.85 : pitch);
  if (tipStyle === "spin") sfx(playWhoosh, 0.9 + Math.random() * 0.2);
  spawnDominoFx(tile, dir, tipStyle === "fall" ? (depth > 5 ? "spark" : "fall") : tipStyle);
  dominoTotal += 1;
  dominoChain = Math.max(dominoChain, depth + 1);
  localStorage.setItem(DOMINO_KEY, String(dominoTotal));
  updateDominoStat();
  if (dominoHint && depth >= 3 && depth % 3 === 0) {
    dominoHint.textContent =
      tipStyle === "spin" ? `甩一圈 ×${depth + 1}` : depth >= 9 ? `越倒越快 ×${depth + 1}` : `连锁 ×${depth + 1}`;
  }

  const next = dir < 0 ? index - 1 : index + 1;
  const loop = dominoLayout === "circle";
  const nextIdx = loop ? (next + tiles.length) % tiles.length : next;
  const inRange = nextIdx >= 0 && nextIdx < tiles.length;
  const withinLap = !loop || depth + 1 < tiles.length;

  if (inRange && withinLap && !tiles[nextIdx].classList.contains("is-down")) {
    const delayBase = Math.max(22, (tall || tipStyle === "spin" ? 100 : 72) - depth * 5);
    const delay = delayBase + Math.random() * 20;
    const hop = tiles[nextIdx].dataset.hop === "1" && Math.random() < 0.8;
    setTimeout(() => {
      if (hop && !tiles[nextIdx].classList.contains("is-down")) {
        tiles[nextIdx].classList.add("is-hop");
        sfx(playClick, 0.9);
        setTimeout(() => {
          tiles[nextIdx].classList.remove("is-hop");
          tipDominoAt(nextIdx, dir, depth + 1, "fall");
        }, 110);
      } else {
        tipDominoAt(nextIdx, dir, depth + 1, "fall");
      }
    }, delay);
  } else {
    finishDominoChain(depth + 1);
  }
}

function perimeterPoints(sides, n, cx, cy, radius, startAng = -Math.PI / 2) {
  const pts = [];
  if (n <= 0) return pts;
  const edgeLens = [];
  const corners = [];
  for (let s = 0; s < sides; s++) {
    const a0 = startAng + (Math.PI * 2 * s) / sides;
    const a1 = startAng + (Math.PI * 2 * (s + 1)) / sides;
    corners.push({
      x0: cx + Math.cos(a0) * radius,
      y0: cy + Math.sin(a0) * radius,
      x1: cx + Math.cos(a1) * radius,
      y1: cy + Math.sin(a1) * radius,
    });
    const dx = corners[s].x1 - corners[s].x0;
    const dy = corners[s].y1 - corners[s].y0;
    edgeLens.push(Math.hypot(dx, dy));
  }
  const total = edgeLens.reduce((a, b) => a + b, 0) || 1;
  for (let i = 0; i < n; i++) {
    let d = ((i + 0.5) / n) * total;
    let s = 0;
    while (s < sides - 1 && d > edgeLens[s]) {
      d -= edgeLens[s];
      s += 1;
    }
    const t = edgeLens[s] ? d / edgeLens[s] : 0;
    const e = corners[s];
    const x = e.x0 + (e.x1 - e.x0) * t;
    const y = e.y0 + (e.y1 - e.y0) * t;
    const face = (Math.atan2(y - cy, x - cx) * 180) / Math.PI + 90;
    pts.push({ x, y, face });
  }
  return pts;
}

function layoutDominoSlots(n) {
  const w = dominoStage?.clientWidth || 360;
  const h = Math.max(dominoStage?.clientHeight || 240, 200);
  const cx = w * 0.5;
  const cy = h * 0.52;
  const slots = [];

  if (dominoLayout === "row") {
    for (let i = 0; i < n; i++) slots.push({ mode: "flow" });
    return slots;
  }
  if (dominoLayout === "col") {
    for (let i = 0; i < n; i++) slots.push({ mode: "flow" });
    return slots;
  }
  if (dominoLayout === "circle") {
    const r = Math.min(w, h) * 0.34;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.PI * 2 * i) / n;
      slots.push({
        mode: "abs",
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r,
        face: (a * 180) / Math.PI + 90,
      });
    }
    return slots;
  }
  if (dominoLayout === "arc") {
    const r = Math.min(w, h) * 0.4;
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0.5 : i / (n - 1);
      const a = Math.PI + t * Math.PI;
      slots.push({
        mode: "abs",
        x: cx + Math.cos(a) * r,
        y: cy * 1.15 + Math.sin(a) * r * 0.72,
        face: (a * 180) / Math.PI + 90,
      });
    }
    return slots;
  }
  if (dominoLayout === "diag") {
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0.5 : i / (n - 1);
      slots.push({
        mode: "abs",
        x: w * (0.14 + t * 0.72),
        y: h * (0.18 + t * 0.62),
        face: 40,
      });
    }
    return slots;
  }
  if (dominoLayout === "zig") {
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0.5 : i / (n - 1);
      const zig = (i % 2 === 0 ? -1 : 1) * Math.min(w, h) * 0.08;
      slots.push({
        mode: "abs",
        x: w * (0.12 + t * 0.76),
        y: h * (0.55 + zig / h),
        face: i % 2 === 0 ? -18 : 18,
      });
    }
    return slots;
  }
  if (dominoLayout === "tri") {
    return perimeterPoints(3, n, cx, cy * 1.05, Math.min(w, h) * 0.36, -Math.PI / 2).map((p) => ({
      mode: "abs",
      ...p,
    }));
  }
  if (dominoLayout === "square") {
    return perimeterPoints(4, n, cx, cy, Math.min(w, h) * 0.34, -Math.PI / 4).map((p) => ({
      mode: "abs",
      ...p,
    }));
  }
  for (let i = 0; i < n; i++) slots.push({ mode: "flow" });
  return slots;
}

function buildDomino() {
  if (!dominoRow || !dominoStage) return;
  dominoBusy = false;
  dominoPending = 0;
  dominoChain = 0;
  dominoRow.innerHTML = "";
  if (dominoFx) dominoFx.innerHTML = "";
  dominoStage.dataset.layout = dominoLayout;
  dominoStage.classList.toggle("is-field", dominoLayout !== "row" && dominoLayout !== "col");
  dominoStage.classList.toggle("is-col", dominoLayout === "col");
  if (dominoHint) dominoHint.textContent = dominoHintDefault();

  const slots = layoutDominoSlots(dominoCount);
  for (let i = 0; i < dominoCount; i++) {
    const tile = document.createElement("button");
    tile.type = "button";
    const tall = Math.random() < 0.1;
    const stubborn = Math.random() < 0.1;
    const hop = Math.random() < 0.1;
    tile.className = `domino-tile${tall ? " is-tall" : ""}`;
    tile.dataset.stubborn = stubborn ? "1" : "0";
    tile.dataset.hop = hop ? "1" : "0";
    tile.dataset.i = String(i);
    tile.style.setProperty("--c", DOMINO_COLORS[i % DOMINO_COLORS.length]);
    tile.style.setProperty("--delay", `${(i * 0.025).toFixed(2)}s`);
    tile.style.setProperty("--lean", `${(Math.random() * 2.4 - 1.2).toFixed(1)}deg`);
    const slot = slots[i] || { mode: "flow" };
    if (slot.mode === "abs") {
      tile.classList.add("is-placed");
      tile.style.left = `${slot.x}px`;
      tile.style.top = `${slot.y}px`;
      tile.style.setProperty("--face", `${slot.face ?? 0}deg`);
    }
    const dots = 1 + (i % 6);
    tile.innerHTML = `<span class="domino-half">${"<i></i>".repeat(Math.min(3, dots))}</span><span class="domino-line"></span><span class="domino-half">${"<i></i>".repeat(1 + (i % 3))}</span>`;
    tile.setAttribute("aria-label", stubborn ? `倔多米诺 ${i + 1}` : `多米诺 ${i + 1}`);
    tile.addEventListener("click", (e) => {
      if (tile.classList.contains("is-down") || dominoBusy) return;
      dominoBusy = true;
      dominoChain = 0;
      const rect = tile.getBoundingClientRect();
      const ratio =
        dominoLayout === "col"
          ? (e.clientY - rect.top) / rect.height
          : (e.clientX - rect.left) / rect.width;
      const bothWays = ratio > 0.36 && ratio < 0.64 && i > 0 && i < dominoCount - 1 && dominoLayout !== "circle";
      if (bothWays) {
        dominoPending = 2;
        tipDominoAt(i, 1, 0);
        setTimeout(() => tipDominoAt(i - 1, -1, 1), 50);
      } else {
        dominoPending = 1;
        const dir = ratio < 0.5 ? -1 : 1;
        tipDominoAt(i, dir, 0);
      }
    });
    dominoRow.appendChild(tile);
  }
  updateDominoStat();
}

function tipAllDomino() {
  if (!dominoRow) return;
  const tiles = [...dominoRow.querySelectorAll(".domino-tile:not(.is-down)")];
  if (!tiles.length) {
    buildDomino();
    setTimeout(() => tipAllDomino(), 90);
    return;
  }
  if (dominoBusy) return;
  dominoBusy = true;
  dominoPending = 1;
  if (dominoLayout === "circle") {
    tipDominoAt(0, 1, 0, Math.random() < 0.35 ? "spin" : "out");
  } else if (dominoLayout === "col") {
    tipDominoAt(0, 1, 0);
  } else {
    tipDominoAt(0, 1, 0, Math.random() < 0.25 ? "spin" : "fall");
  }
}

document.getElementById("dominoLayouts")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-domino-layout]");
  if (!btn || dominoBusy) return;
  dominoLayout = btn.dataset.dominoLayout || "row";
  document.querySelectorAll("#dominoLayouts .chip").forEach((c) => {
    c.classList.toggle("is-active", c === btn);
  });
  buildDomino();
  sfx(playClick, 1);
});
document.getElementById("dominoDensity")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-domino-n]");
  if (!btn || dominoBusy) return;
  dominoCount = Number(btn.dataset.dominoN) || 14;
  document.querySelectorAll("#dominoDensity .chip").forEach((c) => {
    c.classList.toggle("is-active", c === btn);
  });
  buildDomino();
});
document.getElementById("dominoReset")?.addEventListener("click", () => {
  if (dominoBusy) return;
  buildDomino();
});
document.getElementById("dominoTipAll")?.addEventListener("click", tipAllDomino);

window.addEventListener("resize", () => {
  if (activeTool !== "domino") return;
  if (dominoLayout === "row" || dominoLayout === "col") return;
  if (dominoBusy) return;
  buildDomino();
});

/* —— 吹蒲公英 —— */
const DANDE_KEY = "pianke-dande-total";
const DANDE_MAX_DESKTOP = 32;
const DANDE_MAX_LITE = 12;
const DANDE_DEFAULT_DESKTOP = 20;
const DANDE_DEFAULT_LITE = 8;
const DANDE_ADD_MANY_DESKTOP = 8;
const DANDE_ADD_MANY_LITE = 4;
const DANDE_FLY_CAP_DESKTOP = 220;
const DANDE_FLY_CAP_LITE = 70;
let dandeTotal = Number(localStorage.getItem(DANDE_KEY) || 0) || 0;
const dandeCanvas = document.getElementById("dandeCanvas");
const dandeCtx = dandeCanvas?.getContext("2d", { alpha: false });
const dandeStat = document.getElementById("dandeStat");
const dandeHint = document.getElementById("dandeHint");
let dandeFlowers = [];
let dandeFlying = [];
let dandeGusts = [];
let dandePuffs = [];
let dandeRaf = 0;
let dandeBlowing = false;
let dandeTarget = null;
let dandePtrX = 0;
let dandePtrY = 0;
let dandeWindX = 0.35;
let dandeWindY = -0.15;
let dandeSway = 0;
let dandeBloomCount = 0;
let dandeBlowPower = 0;
let dandeGatherCool = 0;
let dandeSfxAt = 0;
let dandeSkyCache = null;

function dandeMax() {
  return isLiteAnim() ? DANDE_MAX_LITE : DANDE_MAX_DESKTOP;
}
function dandeDefault() {
  return isLiteAnim() ? DANDE_DEFAULT_LITE : DANDE_DEFAULT_DESKTOP;
}
function dandeAddMany() {
  return isLiteAnim() ? DANDE_ADD_MANY_LITE : DANDE_ADD_MANY_DESKTOP;
}
function dandeFlyCap() {
  return isLiteAnim() ? DANDE_FLY_CAP_LITE : DANDE_FLY_CAP_DESKTOP;
}

function updateDandeStat() {
  if (!dandeStat) return;
  const n = dandeFlowers.length;
  dandeStat.textContent =
    n > 1 ? `飞走 ${dandeTotal} 絮 · ${n} 朵` : `飞走 ${dandeTotal} 絮`;
}

function resizeDande() {
  if (!dandeCanvas) return;
  const rect = dandeCanvas.parentElement.getBoundingClientRect();
  const w = Math.floor(rect.width);
  const h = Math.min(460, Math.max(300, Math.floor(window.innerHeight * 0.44)));
  if (dandeCanvas.width !== w || dandeCanvas.height !== h) {
    dandeCanvas.width = w;
    dandeCanvas.height = h;
    dandeSkyCache = null;
  }
  dandePtrX = w * 0.5;
  dandePtrY = h * 0.4;
  for (const f of dandeFlowers) {
    f.hx = Math.max(36, Math.min(w - 36, f.hx));
    // Keep heads in the upper~mid band (allow shorter near stems)
    f.hy = Math.max(40, Math.min(h * 0.52, f.hy));
  }
}

function makeDandeSeeds(scale) {
  const lite = isLiteAnim();
  const dense = Math.random() < (lite ? 0.3 : 0.45);
  const base = lite ? (dense ? 28 : 20) : dense ? 72 : 54;
  const spread = lite ? 10 : 30;
  const n = Math.round((base + Math.random() * spread) * (0.72 + scale * 0.48));
  const seeds = [];
  for (let i = 0; i < n; i++) {
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.28;
    const layer = Math.random();
    seeds.push({
      ang,
      r: (7 + layer * 28 + Math.random() * 7) * scale,
      len: (9 + Math.random() * 11) * (0.85 + scale * 0.2),
      wob: Math.random() * Math.PI * 2,
      cling: Math.random() < 0.24 ? 0.55 + Math.random() * 0.45 : 0,
      size: (1.4 + Math.random() * 1.35) * (0.75 + scale * 0.35),
      spokes: lite ? 3 : 4 + ((Math.random() * 4) | 0),
      hue: Math.random() < 0.12 ? 0.08 : 0,
    });
  }
  for (let i = seeds.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [seeds[i], seeds[j]] = [seeds[j], seeds[i]];
  }
  return { seeds, dense };
}

function dandeHeadPos(f) {
  const amp = (3.2 + f.depth * 3.5) * f.scale;
  const swayX =
    Math.sin(dandeSway + f.swayPhase) * amp +
    dandeWindX * (dandeBlowing && dandeTarget === f ? 3.5 : 0.9) * f.depth;
  return {
    hx: f.hx + swayX,
    hy: f.hy + Math.cos(dandeSway * 0.7 + f.swayPhase) * amp * 0.22,
  };
}

function pickDandeDepth(bias = "field") {
  // Plenty far + near (tall); mid thinner so depth still reads
  const r = Math.random();
  if (bias === "near") return 0.7 + Math.random() * 0.26;
  if (bias === "far") return 0.06 + Math.random() * 0.26;
  if (r < 0.38) return 0.06 + Math.random() * 0.26;
  if (r < 0.58) return 0.34 + Math.random() * 0.28;
  return 0.68 + Math.random() * 0.28;
}

function pickDandeSlot(depth) {
  const w = dandeCanvas.width;
  const h = dandeCanvas.height;
  // Near heads high (long stem); far heads sit lower so the plant reads stubbier
  // Prefer packing close (挨着) — stems may overlap, heads stay readable
  const packMin = 28 + depth * 10;
  let hx = 0;
  let hy = 0;
  let best = -1;
  for (let tryN = 0; tryN < 16; tryN++) {
    const x = w * (0.05 + Math.random() * 0.9);
    // Near heads lower so the tallest stems aren't sky-high
    const y = h * (0.24 + depth * 0.24 + (Math.random() - 0.5) * 0.04);
    let minD = Infinity;
    for (const f of dandeFlowers) {
      const d = Math.hypot(f.hx - x, f.hy - y);
      if (d < minD) minD = d;
    }
    if (!dandeFlowers.length) minD = 999;
    if (minD > best) {
      best = minD;
      hx = x;
      hy = y;
      if (minD > packMin) break;
    }
  }
  return { hx, hy };
}

function refillDandeFlower(f) {
  const { seeds } = makeDandeSeeds(f.scale);
  f.seeds = seeds;
  f.bloom = 0;
  f.emptyT = 0;
  f.blowPower = 0;
}

function addDandeFlower(opts = {}) {
  if (!dandeCanvas || dandeFlowers.length >= dandeMax()) return null;
  const depth =
    opts.depth != null ? opts.depth : pickDandeDepth(opts.bias || "field");
  // Far heads smaller; near stay modest vs long stems
  const scale =
    opts.scale != null
      ? opts.scale
      : 0.42 + depth * 0.65 + (Math.random() - 0.5) * 0.05;
  const slot = opts.hx != null ? { hx: opts.hx, hy: opts.hy } : pickDandeSlot(depth);
  const { seeds, dense } = makeDandeSeeds(scale);
  const f = {
    hx: slot.hx,
    hy: slot.hy,
    depth,
    scale: Math.max(0.45, Math.min(1.12, scale)),
    alpha: 0.5 + depth * 0.5,
    swayPhase: Math.random() * Math.PI * 2,
    seeds,
    bloom: opts.instant ? 1 : 0,
    emptyT: 0,
    blowPower: 0,
    dense,
  };
  dandeFlowers.push(f);
  // Keep far→near order so draw can skip per-frame sort
  dandeFlowers.sort((a, b) => a.depth - b.depth);
  return f;
}

function spawnDandeField(count) {
  dandeFlowers = [];
  dandeFlying = [];
  dandeGusts = [];
  dandePuffs = [];
  dandeTarget = null;
  dandeBlowPower = 0;
  const n = Math.min(dandeMax(), Math.max(1, (count ?? dandeDefault()) | 0));
  // Dense far + near clumps; thinner mid so depth still reads
  const farN = Math.round(n * 0.38);
  const midN = Math.max(1, Math.round(n * 0.2));
  const nearN = Math.max(0, n - farN - midN);
  const depths = [];
  for (let i = 0; i < farN; i++) depths.push(pickDandeDepth("far"));
  for (let i = 0; i < midN; i++) depths.push(0.34 + Math.random() * 0.28);
  for (let i = 0; i < nearN; i++) depths.push(pickDandeDepth("near"));
  for (let i = depths.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [depths[i], depths[j]] = [depths[j], depths[i]];
  }
  for (let i = 0; i < depths.length; i++) {
    addDandeFlower({ depth: depths[i], instant: i < 5 });
  }
  if (dandeHint) {
    dandeHint.textContent = `一丛 ${n} 朵 · 远近挨着 · 点哪朵吹哪朵`;
  }
}

function addManyDande(count) {
  if (!dandeCanvas) return;
  resizeDande();
  const wantN = count ?? dandeAddMany();
  let added = 0;
  const want = Math.min(wantN, dandeMax() - dandeFlowers.length);
  for (let i = 0; i < want; i++) {
    // Prefer near tall + far stubs so the field stays full at both depths
    const bias = i % 3 === 1 ? "far" : i % 3 === 2 ? "mid" : "near";
    const depth =
      bias === "mid" ? 0.34 + Math.random() * 0.28 : pickDandeDepth(bias);
    if (addDandeFlower({ depth })) added += 1;
  }
  if (!added) {
    if (dandeHint) dandeHint.textContent = "已经够密了 · 先吹走几朵再加";
    return;
  }
  if (dandeHint) dandeHint.textContent = `又开了 ${added} 朵 · 远近挨着`;
  updateDandeStat();
  sfx(playSeed, 0.62);
}

function setDandeWindFromPointer(clientX, clientY, flower) {
  if (!dandeCanvas) return;
  const rect = dandeCanvas.getBoundingClientRect();
  dandePtrX = clientX - rect.left;
  dandePtrY = clientY - rect.top;
  const head = flower ? dandeHeadPos(flower) : { hx: dandePtrX, hy: dandePtrY };
  const dx = dandePtrX - head.hx;
  const dy = dandePtrY - head.hy;
  const len = Math.hypot(dx, dy) || 1;
  dandeWindX = (dx / len) * 0.9 + 0.15;
  dandeWindY = (dy / len) * 0.55 - 0.35;
}

function nearestDandeFlower(px, py, maxDist) {
  let best = null;
  let bestD = maxDist ?? Infinity;
  for (const f of dandeFlowers) {
    if (!f.seeds.length) continue;
    const { hx, hy } = dandeHeadPos(f);
    const hitR = 42 * f.scale + 18;
    const d = Math.hypot(px - hx, py - hy);
    const lim = maxDist != null ? maxDist : hitR * 1.35;
    if (d <= lim && d < bestD) {
      best = f;
      bestD = d;
    }
  }
  return best;
}

function spawnDandeGust(flower, power) {
  const { hx, hy } = flower ? dandeHeadPos(flower) : { hx: dandePtrX, hy: dandePtrY };
  for (let i = 0; i < 2 + ((power * 3) | 0); i++) {
    dandeGusts.push({
      x: hx + (Math.random() - 0.5) * 20,
      y: hy + (Math.random() - 0.5) * 16,
      vx: dandeWindX * (1.5 + Math.random()) + (Math.random() - 0.5),
      vy: dandeWindY * (1.2 + Math.random()) - Math.random(),
      life: 0.55 + Math.random() * 0.35,
      w: 10 + Math.random() * 22,
    });
  }
  dandePuffs.push({
    x: dandePtrX,
    y: dandePtrY,
    r: 8 + power * 10,
    life: 0.5 + power * 0.15,
  });
}

function releaseDandeSeed(flower, s, power) {
  const lite = isLiteAnim();
  const cap = dandeFlyCap();
  if (dandeFlying.length >= cap) {
    dandeFlying.splice(0, dandeFlying.length - cap + 1);
  }
  const { hx, hy } = dandeHeadPos(flower);
  const speed = (1.1 + Math.random() * 2.4) * power;
  const drift = 0.7 + Math.random() * 0.8;
  dandeFlying.push({
    x: hx + Math.cos(s.ang) * s.r * flower.bloom,
    y: hy + Math.sin(s.ang) * s.r * 0.72 * flower.bloom,
    vx: dandeWindX * speed * drift + Math.cos(s.ang) * speed * 0.45 + (Math.random() - 0.5) * 1.2,
    vy: dandeWindY * speed * 0.9 - 1.2 - Math.random() * 2.2 * power,
    life: 1,
    fade: 0.0038 + Math.random() * 0.004,
    rot: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.28,
    len: s.len,
    size: s.size,
    spokes: lite ? Math.min(3, s.spokes) : s.spokes,
    swirl: (Math.random() - 0.5) * 0.1,
    phase: Math.random() * Math.PI * 2,
    trail: !lite && Math.random() > 0.5,
    hue: s.hue || 0,
    bob: 0.4 + Math.random() * 0.8,
    depth: flower.depth,
    alphaMul: 0.55 + flower.depth * 0.45,
  });
  dandeTotal += 1;
}

function gatherDandeSeeds() {
  if (dandeGatherCool > 0 || !dandeFlying.length || !dandeFlowers.length) return;
  dandeGatherCool = 28;
  const flower =
    nearestDandeFlower(dandePtrX, dandePtrY, 160) ||
    dandeFlowers.reduce((a, b) => (a.depth >= b.depth ? a : b));
  const { hx, hy } = dandeHeadPos(flower);
  let took = 0;
  for (let i = dandeFlying.length - 1; i >= 0 && took < 7; i--) {
    const f = dandeFlying[i];
    const dist = Math.hypot(f.x - hx, f.y - hy);
    if (dist > 130 * flower.scale || f.life < 0.25) continue;
    dandeFlying.splice(i, 1);
    flower.seeds.push({
      ang: Math.atan2(f.y - hy, f.x - hx) + (Math.random() - 0.5) * 0.4,
      r: (10 + Math.random() * 20) * flower.scale,
      len: f.len,
      wob: f.rot,
      cling: 0.35 + Math.random() * 0.3,
      size: f.size,
      spokes: f.spokes,
      hue: f.hue || 0,
    });
    took += 1;
  }
  if (!took) return;
  flower.emptyT = 0;
  if (flower.bloom < 0.85) flower.bloom = 0.85;
  spawnDandeGust(flower, 0.5);
  sfx(playSeed, 0.55);
  if (dandeHint) dandeHint.textContent = `拢回 ${took} 缕 · 再吹走`;
  updateDandeStat();
}

function blowDandeFlower(flower, power = 1, charge = 0) {
  if (!flower || !flower.seeds.length || flower.bloom < 0.55) return 0;
  const boosted = power * (1 + charge * 0.35);
  const takeMul = isLiteAnim() ? 3.5 : 6;
  const take = Math.min(flower.seeds.length, Math.max(1, Math.round(2 + boosted * takeMul)));
  let released = 0;
  for (let i = flower.seeds.length - 1; i >= 0 && released < take; i--) {
    const s = flower.seeds[i];
    if (s.cling > 0 && boosted < 0.7 + s.cling * 0.5) {
      s.cling *= 0.82;
      s.wob += 0.35;
      continue;
    }
    flower.seeds.splice(i, 1);
    releaseDandeSeed(flower, s, boosted);
    released += 1;
  }
  if (!released) {
    for (const s of flower.seeds) s.wob += 0.15 * boosted;
    return 0;
  }
  spawnDandeGust(flower, boosted);
  return released;
}

function blowDande(power = 1) {
  const flower = dandeTarget;
  if (!flower) return;
  const charge = flower === dandeTarget ? dandeBlowPower : flower.blowPower || 0;
  const released = blowDandeFlower(flower, power, charge);
  if (!released) return;
  localStorage.setItem(DANDE_KEY, String(dandeTotal));
  updateDandeStat();
  const now = performance.now();
  if (now - dandeSfxAt > 90) {
    dandeSfxAt = now;
    sfx(playSeed, 0.72 + power * 0.35);
  }
  if (!flower.seeds.length && dandeHint) {
    dandeHint.textContent = "这朵吹光了 · 绒絮还在飘，会再绽开";
  }
}

function blowAllDande() {
  if (!dandeFlowers.length) return;
  dandeWindX = 0.55 + Math.random() * 0.45;
  dandeWindY = -0.55 - Math.random() * 0.35;
  dandePtrX = dandeCanvas.width * 0.5;
  dandePtrY = dandeCanvas.height * 0.35;
  let total = 0;
  const sweeps = isLiteAnim() ? 2 : 4;
  for (const f of dandeFlowers) {
    // strong sweep — multiple bursts so clingy seeds loosen
    for (let k = 0; k < sweeps; k++) {
      total += blowDandeFlower(f, 1.35 + k * 0.25, 1.4);
    }
  }
  if (!total) {
    if (dandeHint) dandeHint.textContent = "绒絮还没长满 · 等一等再吹";
    return;
  }
  localStorage.setItem(DANDE_KEY, String(dandeTotal));
  updateDandeStat();
  sfx(playSeed, 1.05);
  if (dandeHint) dandeHint.textContent = `一键吹走 ${total} 絮 · 整丛散开了`;
}

function drawDandeFlower(f) {
  const { height: h } = dandeCanvas;
  const lite = isLiteAnim();
  if (f.bloom < 1) f.bloom = Math.min(1, f.bloom + 0.028);
  const { hx, hy } = dandeHeadPos(f);
  const sc = f.scale;
  // Near: root low + long min stem; far/mid: shorter so depth reads stubbier
  // Soften the tallest further without stubbing far/mid
  const groundY = h * (0.5 + f.depth * 0.3);
  const minStem = h * (0.22 + f.depth * 0.18);
  const stemBaseY = Math.min(h - 4, Math.max(hy + minStem, groundY));
  const stemLen = Math.max(28, stemBaseY - hy);
  const stemBaseX =
    f.hx +
    (Math.sin(dandeSway * 0.5 + f.swayPhase) * 5 + dandeWindX * 1.4) * f.depth;
  const midX = f.hx + 10 * sc + dandeWindX * 4 * f.depth;
  const midY = hy + stemLen * 0.42;

  dandeCtx.globalAlpha = f.alpha;
  // stem — thin & tall
  dandeCtx.strokeStyle = `rgba(111,158,122,${0.55 + f.depth * 0.4})`;
  dandeCtx.lineWidth = 1.6 + sc * 0.9;
  dandeCtx.lineCap = "round";
  dandeCtx.beginPath();
  dandeCtx.moveTo(stemBaseX, stemBaseY);
  dandeCtx.quadraticCurveTo(midX, midY, hx, hy + 8 * sc);
  dandeCtx.stroke();

  // leaves ~⅓ up from base along the long stem (near only on lite)
  if (f.depth > (lite ? 0.55 : 0.28)) {
    const leafT = 0.34;
    const leafY = stemBaseY - stemLen * leafT;
    const leafX =
      stemBaseX + (hx - stemBaseX) * leafT + (midX - stemBaseX) * 0.25;
    const leafSc = 0.85 + f.depth * 0.25;
    dandeCtx.fillStyle = `rgba(111,158,122,${0.35 + f.depth * 0.25})`;
    dandeCtx.beginPath();
    dandeCtx.ellipse(
      leafX + 14 * sc * leafSc,
      leafY + 4 * sc,
      12 * sc * leafSc,
      4.5 * sc,
      0.55,
      0,
      Math.PI * 2
    );
    dandeCtx.fill();
    if (!lite) {
      dandeCtx.beginPath();
      dandeCtx.ellipse(
        leafX - 11 * sc * leafSc,
        leafY + 8 * sc,
        10 * sc * leafSc,
        4 * sc,
        -0.45,
        0,
        Math.PI * 2
      );
      dandeCtx.fill();
    }
  }

  // head core
  const coreR = 4.5 * sc * Math.max(0.3, f.bloom);
  dandeCtx.fillStyle = "#c9a66b";
  dandeCtx.beginPath();
  dandeCtx.arc(hx, hy, coreR, 0, Math.PI * 2);
  dandeCtx.fill();
  dandeCtx.fillStyle = "rgba(232,200,140,.45)";
  dandeCtx.beginPath();
  dandeCtx.arc(hx - 1 * sc, hy - 1 * sc, 2 * sc * f.bloom, 0, Math.PI * 2);
  dandeCtx.fill();

  const windLean = dandeWindX * (dandeBlowing && dandeTarget === f ? 0.18 : 0.05) * f.depth;
  const charge = dandeTarget === f ? dandeBlowPower : 0;
  for (const s of f.seeds) {
    const clingShake = s.cling > 0.2 ? Math.sin(s.wob * 3) * 0.08 : 0;
    const br = s.r * f.bloom;
    const ang = s.ang + Math.sin(s.wob) * 0.06 + clingShake + windLean;
    const x = hx + Math.cos(ang) * br;
    const y = hy + Math.sin(ang) * br * 0.72;
    dandeCtx.strokeStyle = "rgba(242,239,230,.72)";
    dandeCtx.lineWidth = Math.max(0.7, sc);
    dandeCtx.beginPath();
    dandeCtx.moveTo(hx, hy);
    dandeCtx.lineTo(x, y);
    dandeCtx.stroke();
    const warm = s.hue || 0;
    dandeCtx.fillStyle =
      s.cling > 0.25
        ? `rgba(255,${250 - warm * 80},${235 - warm * 40},.95)`
        : `rgba(248,${246 - warm * 60},${240 - warm * 30},.9)`;
    dandeCtx.beginPath();
    dandeCtx.arc(x, y, s.size * f.bloom, 0, Math.PI * 2);
    dandeCtx.fill();
    // H5: skip spoke rays — biggest per-seed draw cost
    if (!lite) {
      for (let k = 0; k < s.spokes; k++) {
        const a = s.wob + (k * Math.PI * 2) / s.spokes;
        const fl = 3.2 + s.size;
        dandeCtx.strokeStyle = "rgba(232,224,208,.55)";
        dandeCtx.beginPath();
        dandeCtx.moveTo(x, y);
        dandeCtx.lineTo(x + Math.cos(a) * fl, y + Math.sin(a) * fl);
        dandeCtx.stroke();
      }
    }
    s.wob += 0.018 + Math.abs(dandeWindX) * 0.012 * f.depth + charge * 0.01;
  }
  dandeCtx.globalAlpha = 1;

  // auto re-bloom per flower
  if (!f.seeds.length) {
    f.emptyT += 1;
    const flySoft = lite ? 10 : 18;
    if (f.emptyT > 90 && dandeFlying.length < flySoft) {
      dandeBloomCount += 1;
      refillDandeFlower(f);
      updateDandeStat();
      if (dandeHint) dandeHint.textContent = "又开一朵 · 继续吹";
    }
  }
}

function drawDandelion() {
  if (!dandeCtx || !dandeCanvas) return;
  const { width: w, height: h } = dandeCanvas;
  const lite = isLiteAnim();
  dandeCtx.clearRect(0, 0, w, h);
  dandeSway += 0.018;
  if (dandeGatherCool > 0) dandeGatherCool -= 1;
  if (dandeBlowing) dandeBlowPower = Math.min(1.8, dandeBlowPower + 0.028);
  else dandeBlowPower = Math.max(0, dandeBlowPower - 0.06);

  if (!dandeSkyCache || dandeSkyCache.h !== h) {
    const sky = dandeCtx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#1a2838");
    sky.addColorStop(0.45, "#243448");
    sky.addColorStop(0.78, "#2a3a2e");
    sky.addColorStop(1, "#243628");
    dandeSkyCache = { h, sky };
  }
  dandeCtx.fillStyle = dandeSkyCache.sky;
  dandeCtx.fillRect(0, 0, w, h);

  // soft ground bands for depth cue
  dandeCtx.fillStyle = "rgba(42,58,46,.35)";
  dandeCtx.beginPath();
  dandeCtx.ellipse(w * 0.5, h + 10, w * 0.62, 48, 0, 0, Math.PI * 2);
  dandeCtx.fill();
  if (!lite) {
    dandeCtx.fillStyle = "rgba(36,50,40,.28)";
    dandeCtx.beginPath();
    dandeCtx.ellipse(w * 0.35, h + 4, w * 0.4, 32, 0, 0, Math.PI * 2);
    dandeCtx.fill();
  }

  dandeCtx.fillStyle = "rgba(242,239,230,.08)";
  const mistN = lite ? 5 : 14;
  for (let i = 0; i < mistN; i++) {
    const mx = ((dandeSway * 12 + i * 47) % (w + 40)) - 20;
    const my = h * 0.1 + ((i * 53 + dandeSway * 8) % (h * 0.55));
    dandeCtx.beginPath();
    dandeCtx.arc(mx, my, 1 + (i % 3) * 0.35, 0, Math.PI * 2);
    dandeCtx.fill();
  }

  // far → near (kept sorted on add)
  for (const f of dandeFlowers) drawDandeFlower(f);

  for (let i = dandePuffs.length - 1; i >= 0; i--) {
    const p = dandePuffs[i];
    p.r += 1.8 + dandeBlowPower;
    p.life -= 0.035;
    if (p.life <= 0) {
      dandePuffs.splice(i, 1);
      continue;
    }
    dandeCtx.globalAlpha = p.life * 0.35;
    dandeCtx.strokeStyle = "rgba(220,235,250,.9)";
    dandeCtx.lineWidth = 1.4;
    dandeCtx.beginPath();
    dandeCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    dandeCtx.stroke();
    dandeCtx.globalAlpha = 1;
  }

  for (let i = dandeGusts.length - 1; i >= 0; i--) {
    const g = dandeGusts[i];
    g.x += g.vx;
    g.y += g.vy;
    g.life -= 0.03;
    if (g.life <= 0) {
      dandeGusts.splice(i, 1);
      continue;
    }
    dandeCtx.globalAlpha = g.life * 0.45;
    dandeCtx.strokeStyle = "rgba(220,230,240,.8)";
    dandeCtx.lineWidth = 1.2;
    dandeCtx.beginPath();
    dandeCtx.moveTo(g.x, g.y);
    dandeCtx.lineTo(g.x + g.vx * g.w * 0.4, g.y + g.vy * g.w * 0.35);
    dandeCtx.stroke();
    dandeCtx.globalAlpha = 1;
  }

  for (let i = dandeFlying.length - 1; i >= 0; i--) {
    const f = dandeFlying[i];
    f.phase += 0.05 + (f.bob || 0.5) * 0.02;
    const bobY = Math.sin(f.phase * (f.bob || 0.6)) * 0.85;
    const swirlX = Math.sin(f.phase) * (0.55 + Math.abs(f.swirl) * 4);
    f.x += f.vx + swirlX;
    f.y += f.vy + bobY + Math.cos(f.phase * 0.7) * 0.25;
    f.vy += 0.01;
    f.vx += f.swirl + Math.sin(f.rot) * 0.03 + dandeWindX * 0.015;
    f.vx *= 0.994;
    f.vy *= 0.998;
    f.rot += f.spin;
    f.life -= f.fade;
    if (f.life <= 0 || f.y > h + 30 || f.x < -50 || f.x > w + 50) {
      dandeFlying.splice(i, 1);
    }
  }
  const drawFly = lite
    ? dandeFlying
    : dandeFlying.slice().sort((a, b) => (a.depth || 0) - (b.depth || 0));
  for (const f of drawFly) {
    const a = Math.max(0, f.life) * (f.alphaMul || 1);
    const warm = f.hue || 0;
    const fluff = warm > 0 ? `rgb(255,${236 - warm * 40},${210})` : "#f2efe6";
    if (f.trail && a > 0.3) {
      dandeCtx.globalAlpha = a * 0.22;
      dandeCtx.fillStyle = fluff;
      dandeCtx.beginPath();
      dandeCtx.arc(f.x - f.vx * 2.2, f.y - f.vy * 2.2, f.size * 0.55, 0, Math.PI * 2);
      dandeCtx.fill();
    }
    dandeCtx.globalAlpha = a;
    dandeCtx.fillStyle = fluff;
    dandeCtx.beginPath();
    dandeCtx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
    dandeCtx.fill();
    if (!lite) {
      for (let k = 0; k < f.spokes; k++) {
        const ang = f.rot + (k * Math.PI * 2) / f.spokes;
        dandeCtx.strokeStyle = "rgba(242,239,230,.7)";
        dandeCtx.lineWidth = 1;
        dandeCtx.beginPath();
        dandeCtx.moveTo(f.x, f.y);
        dandeCtx.lineTo(f.x + Math.cos(ang) * f.len * 0.5, f.y + Math.sin(ang) * f.len * 0.5);
        dandeCtx.stroke();
      }
    }
    dandeCtx.globalAlpha = 1;
  }
}

function loopDande() {
  if (activeTool !== "dandelion" || document.hidden) {
    dandeRaf = 0;
    return;
  }
  drawDandelion();
  if (dandeBlowing && dandeTarget && dandeTarget.seeds.length) {
    blowDande(0.45 + dandeBlowPower * 0.55);
  }
  dandeRaf = requestAnimationFrame(loopDande);
}

function startDandelion() {
  resizeDande();
  if (!dandeFlowers.length) spawnDandeField();
  updateDandeStat();
  if (!dandeRaf) dandeRaf = requestAnimationFrame(loopDande);
}

function stopDandelion() {
  cancelAnimationFrame(dandeRaf);
  dandeRaf = 0;
  dandeBlowing = false;
  dandeTarget = null;
}

bindPanSafePointer(dandeCanvas, {
  onDown(e) {
    dandeBlowing = true;
    dandeBlowPower = Math.max(dandeBlowPower, 0.35);
    const rect = dandeCanvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    dandeTarget =
      nearestDandeFlower(px, py) ||
      nearestDandeFlower(px, py, 140) ||
      dandeFlowers.find((f) => f.seeds.length) ||
      null;
    setDandeWindFromPointer(e.clientX, e.clientY, dandeTarget);
    if (dandeTarget) blowDande(1.15);
  },
  onMove(e) {
    if (!dandeBlowing) return;
    const rect = dandeCanvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const next = nearestDandeFlower(px, py);
    if (next) dandeTarget = next;
    setDandeWindFromPointer(e.clientX, e.clientY, dandeTarget);
  },
  onUp() {
    dandeBlowing = false;
  },
  onCancel() {
    dandeBlowing = false;
  },
});
dandeCanvas?.addEventListener("dblclick", (e) => {
  e.preventDefault();
  const rect = dandeCanvas.getBoundingClientRect();
  dandePtrX = e.clientX - rect.left;
  dandePtrY = e.clientY - rect.top;
  gatherDandeSeeds();
});
document.getElementById("dandeAddMany")?.addEventListener("click", () => {
  addManyDande();
});
document.getElementById("dandeBlowAll")?.addEventListener("click", () => {
  blowAllDande();
});
document.getElementById("dandeReset")?.addEventListener("click", () => {
  resizeDande();
  if (dandeFlowers.length >= dandeMax()) {
    if (dandeHint) dandeHint.textContent = "已经够密了 · 先吹或加点别的";
    return;
  }
  // Prefer tall near flowers so they keep packing with the front cluster
  const f = addDandeFlower({ depth: pickDandeDepth("near") });
  if (f && dandeHint) dandeHint.textContent = f.dense ? "新开一朵，特别密" : "又长出一朵";
  updateDandeStat();
  sfx(playSeed, 0.6);
});

/* —— 拍蚊子 —— */
const SWAT_KEY = "pianke-swat-total";
const SWAT_STYLE_KEY = "pianke-swat-style";
const SWAT_SIZE_KEY = "pianke-swat-size";
const SWAT_STYLES = {
  mesh: { label: "网拍", handle: "#6a5a48", head: "#8a9a88", accent: "#c9d4c4", padMult: 1, headLift: 22 },
  racket: { label: "球拍", handle: "#4a3a2a", head: "#c9a66b", accent: "#e8d4a8", padMult: 0.95, headLift: 24 },
  slap: { label: "巴掌", handle: "#c9a088", head: "#e0b8a0", accent: "#f0d0bc", padMult: 1.05, headLift: 20 },
  paper: { label: "报纸", handle: "#8a8478", head: "#e8e2d4", accent: "#5a5a58", padMult: 1.22, headLift: 18 },
  bamboo: { label: "竹板", handle: "#7a8a4a", head: "#a8b86a", accent: "#d4e090", padMult: 1.12, headLift: 16 },
  fan: { label: "蒲扇", handle: "#6a5040", head: "#c4a574", accent: "#e8d4a8", padMult: 1.35, headLift: 20 },
};
const SWAT_SIZES = {
  small: { label: "小", scale: 0.68, pad: 9, hint: "小拍更准，得点正" },
  medium: { label: "中", scale: 1, pad: 17, hint: "中等拍面，好上手" },
  large: { label: "大", scale: 1.42, pad: 32, hint: "大拍好打，扫一片" },
};
let swatTotal = Number(localStorage.getItem(SWAT_KEY) || 0) || 0;
let swatCombo = 0;
let swatComboTimer = 0;
const swatCanvas = document.getElementById("swatCanvas");
const swatCtx = swatCanvas?.getContext("2d");
const swatStat = document.getElementById("swatStat");
const swatHint = document.getElementById("swatHint");
const swatStylesEl = document.getElementById("swatStyles");
const swatSizesEl = document.getElementById("swatSizes");
let mosquitoes = [];
let swatFx = [];
let swatRaf = 0;
let swatSpawnAcc = 0;
let swatMissStreak = 0;
let swatStyle = SWAT_STYLES[localStorage.getItem(SWAT_STYLE_KEY)]
  ? localStorage.getItem(SWAT_STYLE_KEY)
  : "mesh";
let swatSize = SWAT_SIZES[localStorage.getItem(SWAT_SIZE_KEY)]
  ? localStorage.getItem(SWAT_SIZE_KEY)
  : "medium";
let swatPointer = { x: 0, y: 0, inside: false, seen: false };
let swatSwing = 0;
let swatSwingDir = 1;
let swatImpact = 0;
let swatFlash = 0;
let swatPreview = 0;

function swatPad() {
  const base = SWAT_SIZES[swatSize]?.pad ?? 17;
  const mult = SWAT_STYLES[swatStyle]?.padMult ?? 1;
  return base * mult;
}

function swatScale() {
  return SWAT_SIZES[swatSize]?.scale ?? 1;
}

function swatHeadLift() {
  return (SWAT_STYLES[swatStyle]?.headLift ?? 20) * swatScale();
}

function updateSwatStat() {
  if (swatStat) swatStat.textContent = `拍到 ${swatTotal} · 连击 ${swatCombo}`;
}

function syncSwatPickers() {
  swatStylesEl?.querySelectorAll("[data-swat-style]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.swatStyle === swatStyle);
  });
  swatSizesEl?.querySelectorAll("[data-swat-size]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.swatSize === swatSize);
  });
}

function previewSwatter() {
  if (!swatCanvas) return;
  if (!swatPointer.seen) {
    swatPointer.x = swatCanvas.width * 0.55;
    swatPointer.y = swatCanvas.height * 0.62;
    swatPointer.seen = true;
  }
  swatPreview = 1;
  swatSwing = Math.max(swatSwing, 0.55);
  swatSwingDir = swatSwingDir || 1;
  swatCanvas.classList.remove("is-idle");
}

function setSwatStyle(id) {
  if (!SWAT_STYLES[id] || id === swatStyle) return;
  swatStyle = id;
  localStorage.setItem(SWAT_STYLE_KEY, id);
  syncSwatPickers();
  previewSwatter();
  if (swatHint) swatHint.textContent = `换成${SWAT_STYLES[id].label}了 · ${SWAT_SIZES[swatSize].hint}`;
  sfx(playClick, 0.9);
}

function setSwatSize(id) {
  if (!SWAT_SIZES[id] || id === swatSize) return;
  swatSize = id;
  localStorage.setItem(SWAT_SIZE_KEY, id);
  syncSwatPickers();
  previewSwatter();
  if (swatHint) swatHint.textContent = SWAT_SIZES[id].hint;
  sfx(playClick, 0.85);
}

function resizeSwat() {
  if (!swatCanvas) return;
  const rect = swatCanvas.parentElement.getBoundingClientRect();
  const w = Math.floor(rect.width);
  const h = Math.min(420, Math.max(280, Math.floor(window.innerHeight * 0.4)));
  if (swatCanvas.width !== w || swatCanvas.height !== h) {
    swatCanvas.width = w;
    swatCanvas.height = h;
  }
}

function spawnMosquito() {
  if (!swatCanvas) return;
  const w = swatCanvas.width;
  const h = swatCanvas.height;
  const fromLeft = Math.random() > 0.5;
  mosquitoes.push({
    x: fromLeft ? -20 : w + 20,
    y: 40 + Math.random() * (h - 80),
    // slower drift so they're easier to track / swat
    vx: (fromLeft ? 1 : -1) * (0.55 + Math.random() * 0.85),
    vy: (Math.random() - 0.5) * 0.55,
    phase: Math.random() * Math.PI * 2,
    size: 10 + Math.random() * 6,
    buzzed: false,
  });
}

function swatPointerFromEvent(e) {
  const rect = swatCanvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * swatCanvas.width,
    y: ((e.clientY - rect.top) / rect.height) * swatCanvas.height,
  };
}

function swatAt(x, y) {
  const pad = swatPad();
  let hit = false;
  let hitCount = 0;
  for (let i = mosquitoes.length - 1; i >= 0; i--) {
    const m = mosquitoes[i];
    const dx = m.x - x;
    const dy = m.y - y;
    if (dx * dx + dy * dy < (m.size + pad) ** 2) {
      mosquitoes.splice(i, 1);
      hit = true;
      hitCount += 1;
      swatTotal += 1;
      swatCombo += 1;
      swatMissStreak = 0;
      clearTimeout(swatComboTimer);
      swatComboTimer = setTimeout(() => {
        swatCombo = 0;
        updateSwatStat();
      }, 1400);
      localStorage.setItem(SWAT_KEY, String(swatTotal));
      swatFx.push({ x: m.x, y: m.y, life: 1, kind: "splat", combo: swatCombo });
      if (swatCombo >= 3 && swatHint) swatHint.textContent = `连击 ×${swatCombo}！`;
    }
  }
  if (hit) {
    swatImpact = 1;
    swatFlash = Math.min(1, 0.45 + hitCount * 0.18);
    sfx(playSlap, 0.9 + Math.min(0.4, swatCombo * 0.05) + (hitCount > 1 ? 0.1 : 0));
    if (swatCanvas) {
      const shake = Math.min(6, 2 + hitCount * 1.5 + Math.min(3, swatCombo * 0.4));
      swatCanvas.style.transform = `translate(${(Math.random() - 0.5) * shake}px, ${(Math.random() - 0.5) * shake}px)`;
      clearTimeout(swatCanvas.__shakeT);
      swatCanvas.__shakeT = setTimeout(() => {
        swatCanvas.style.transform = "";
      }, 90);
    }
  } else {
    swatCombo = 0;
    swatMissStreak += 1;
    swatFx.push({ x, y, life: 1, kind: "miss", r: pad });
    sfx(playThud, 0.5);
    if (swatMissStreak >= 3 && swatHint) {
      swatHint.textContent = "拍空了，蚊子在笑你";
      swatMissStreak = 0;
    }
  }
  updateSwatStat();
}

function drawSwatterHead(ctx, style, s) {
  const skin = SWAT_STYLES[style] || SWAT_STYLES.mesh;
  if (style === "mesh") {
    ctx.fillStyle = skin.head;
    ctx.strokeStyle = skin.accent;
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.ellipse(0, -22 * s, 18 * s, 22 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(30,36,28,.35)";
    ctx.lineWidth = 1 * s;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 6 * s, -40 * s);
      ctx.lineTo(i * 6 * s, -4 * s);
      ctx.stroke();
    }
    for (let j = 0; j < 5; j++) {
      const yy = -36 * s + j * 7 * s;
      ctx.beginPath();
      ctx.moveTo(-16 * s, yy);
      ctx.lineTo(16 * s, yy);
      ctx.stroke();
    }
    ctx.fillStyle = skin.handle;
    ctx.fillRect(-2.4 * s, -2 * s, 4.8 * s, 38 * s);
    ctx.beginPath();
    ctx.arc(0, 36 * s, 3.2 * s, 0, Math.PI * 2);
    ctx.fill();
  } else if (style === "racket") {
    ctx.fillStyle = skin.head;
    ctx.strokeStyle = skin.accent;
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.ellipse(0, -24 * s, 16 * s, 20 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(80,60,30,.28)";
    ctx.lineWidth = 1 * s;
    for (let a = -0.8; a <= 0.8; a += 0.35) {
      ctx.beginPath();
      ctx.ellipse(0, -24 * s, 14 * s * Math.cos(a), 18 * s, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = skin.handle;
    ctx.beginPath();
    ctx.moveTo(-3.5 * s, -4 * s);
    ctx.lineTo(3.5 * s, -4 * s);
    ctx.lineTo(2.4 * s, 40 * s);
    ctx.lineTo(-2.4 * s, 40 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = skin.accent;
    ctx.fillRect(-3.2 * s, 22 * s, 6.4 * s, 14 * s);
  } else if (style === "slap") {
    ctx.fillStyle = skin.head;
    ctx.beginPath();
    ctx.ellipse(0, -18 * s, 16 * s, 18 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    // fingers
    for (let i = -1.5; i <= 1.5; i++) {
      ctx.beginPath();
      ctx.ellipse(i * 7 * s, -34 * s, 4.2 * s, 10 * s, i * 0.08, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.ellipse(-16 * s, -14 * s, 5 * s, 9 * s, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = skin.accent;
    ctx.beginPath();
    ctx.ellipse(2 * s, -12 * s, 7 * s, 5 * s, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = skin.handle;
    ctx.beginPath();
    ctx.ellipse(0, 8 * s, 7 * s, 10 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (style === "paper") {
    ctx.save();
    ctx.rotate(-0.12);
    ctx.fillStyle = skin.head;
    ctx.strokeStyle = "rgba(90,90,88,.45)";
    ctx.lineWidth = 1.2 * s;
    ctx.fillRect(-16 * s, -36 * s, 32 * s, 40 * s);
    ctx.strokeRect(-16 * s, -36 * s, 32 * s, 40 * s);
    ctx.strokeStyle = skin.accent;
    ctx.lineWidth = 1 * s;
    for (let i = 0; i < 5; i++) {
      const yy = -30 * s + i * 6.5 * s;
      ctx.beginPath();
      ctx.moveTo(-12 * s, yy);
      ctx.lineTo(12 * s, yy);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(90,90,88,.2)";
    ctx.fillRect(-14 * s, -34 * s, 10 * s, 8 * s);
    ctx.restore();
    ctx.fillStyle = skin.handle;
    ctx.fillRect(-2 * s, 2 * s, 4 * s, 28 * s);
  } else if (style === "bamboo") {
    ctx.fillStyle = skin.head;
    ctx.strokeStyle = skin.accent;
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.moveTo(-12 * s, -34 * s);
    ctx.lineTo(12 * s, -34 * s);
    ctx.quadraticCurveTo(14 * s, -34 * s, 14 * s, -30 * s);
    ctx.lineTo(14 * s, 0);
    ctx.quadraticCurveTo(14 * s, 2 * s, 12 * s, 2 * s);
    ctx.lineTo(-12 * s, 2 * s);
    ctx.quadraticCurveTo(-14 * s, 2 * s, -14 * s, 0);
    ctx.lineTo(-14 * s, -30 * s);
    ctx.quadraticCurveTo(-14 * s, -34 * s, -12 * s, -34 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(60,70,30,.35)";
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.moveTo(-14 * s, -22 * s);
    ctx.lineTo(14 * s, -22 * s);
    ctx.moveTo(-14 * s, -10 * s);
    ctx.lineTo(14 * s, -10 * s);
    ctx.stroke();
    ctx.fillStyle = skin.handle;
    ctx.fillRect(-2.6 * s, 0, 5.2 * s, 36 * s);
    ctx.strokeStyle = skin.accent;
    ctx.lineWidth = 1 * s;
    ctx.beginPath();
    ctx.moveTo(-2.6 * s, 12 * s);
    ctx.lineTo(2.6 * s, 12 * s);
    ctx.moveTo(-2.6 * s, 24 * s);
    ctx.lineTo(2.6 * s, 24 * s);
    ctx.stroke();
  } else {
    // fan (蒲扇)
    ctx.fillStyle = skin.head;
    ctx.strokeStyle = skin.accent;
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.moveTo(0, -2 * s);
    ctx.quadraticCurveTo(-28 * s, -8 * s, -24 * s, -28 * s);
    ctx.quadraticCurveTo(-10 * s, -42 * s, 0, -40 * s);
    ctx.quadraticCurveTo(10 * s, -42 * s, 24 * s, -28 * s);
    ctx.quadraticCurveTo(28 * s, -8 * s, 0, -2 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(80,60,40,.3)";
    ctx.lineWidth = 1 * s;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(0, -2 * s);
      ctx.quadraticCurveTo(i * 8 * s, -18 * s, i * 10 * s, -34 * s);
      ctx.stroke();
    }
    ctx.fillStyle = skin.handle;
    ctx.beginPath();
    ctx.moveTo(-2.8 * s, -2 * s);
    ctx.lineTo(2.8 * s, -2 * s);
    ctx.lineTo(2 * s, 38 * s);
    ctx.lineTo(-2 * s, 38 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = skin.accent;
    ctx.fillRect(-3.2 * s, 18 * s, 6.4 * s, 10 * s);
  }
}

function drawSwatterCursor() {
  if (!swatCtx || !swatPointer.seen) return;
  const s = swatScale();
  const headY = -(SWAT_STYLES[swatStyle]?.headLift ?? 20) * s;
  const swing = Math.sin(swatSwing * Math.PI) * swatSwingDir;
  const rot = -0.55 + swing * 1.15;
  const squash = 1 - swatImpact * 0.18;
  const lift = swatSwing * 8 * s;
  swatCtx.save();
  swatCtx.translate(swatPointer.x + swing * 10 * s, swatPointer.y - lift);
  swatCtx.rotate(rot);
  swatCtx.scale(squash, 1 / Math.max(0.75, squash));
  // soft shadow under head
  swatCtx.fillStyle = "rgba(0,0,0,.18)";
  swatCtx.beginPath();
  swatCtx.ellipse(4 * s, -10 * s, 14 * s, 8 * s, 0.2, 0, Math.PI * 2);
  swatCtx.fill();
  drawSwatterHead(swatCtx, swatStyle, s);
  // hit-radius hint while swinging / preview / impact
  if (swatSwing > 0.05 || swatImpact > 0.2 || swatPreview > 0.15) {
    swatCtx.globalAlpha = 0.18 + swatImpact * 0.28 + swatPreview * 0.2;
    swatCtx.strokeStyle = "#c9a66b";
    swatCtx.lineWidth = 1.5;
    swatCtx.beginPath();
    swatCtx.arc(0, headY, swatPad() * 0.9, 0, Math.PI * 2);
    swatCtx.stroke();
    swatCtx.globalAlpha = 1;
  }
  swatCtx.restore();
}

function drawSwat() {
  if (!swatCtx || !swatCanvas) return;
  const { width: w, height: h } = swatCanvas;
  swatCtx.clearRect(0, 0, w, h);
  const bg = swatCtx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#1c2430");
  bg.addColorStop(1, "#141a22");
  swatCtx.fillStyle = bg;
  swatCtx.fillRect(0, 0, w, h);

  // soft lamp glow
  swatCtx.fillStyle = "rgba(201,166,107,.06)";
  swatCtx.beginPath();
  swatCtx.arc(w * 0.7, h * 0.2, 90, 0, Math.PI * 2);
  swatCtx.fill();

  if (swatFlash > 0) {
    swatCtx.fillStyle = `rgba(240,198,106,${swatFlash * 0.16})`;
    swatCtx.fillRect(0, 0, w, h);
    swatFlash = Math.max(0, swatFlash - 0.07);
  }

  if (swatSwing > 0) swatSwing = Math.max(0, swatSwing - 0.085);
  if (swatImpact > 0) swatImpact = Math.max(0, swatImpact - 0.08);
  if (swatPreview > 0) swatPreview = Math.max(0, swatPreview - 0.035);

  for (const m of mosquitoes) {
    m.phase += 0.16;
    m.x += m.vx;
    m.y += m.vy + Math.sin(m.phase) * 0.45;
    m.vy += Math.sin(m.phase * 0.5) * 0.012;
    if (!m.buzzed && Math.random() < 0.01) {
      m.buzzed = true;
      sfx(playBuzz, 0.9 + Math.random() * 0.2);
      setTimeout(() => (m.buzzed = false), 400);
    }
    const wing = Math.sin(m.phase * 2) * 0.5;
    swatCtx.save();
    swatCtx.translate(m.x, m.y);
    swatCtx.rotate(Math.atan2(m.vy, m.vx) * 0.3);
    // wings
    swatCtx.fillStyle = "rgba(160,180,150,.35)";
    swatCtx.beginPath();
    swatCtx.ellipse(-6, -4, 8, 3.5, -0.6 + wing, 0, Math.PI * 2);
    swatCtx.ellipse(6, -4, 8, 3.5, 0.6 - wing, 0, Math.PI * 2);
    swatCtx.fill();
    // body
    swatCtx.fillStyle = "#3a2a20";
    swatCtx.beginPath();
    swatCtx.ellipse(0, 0, m.size * 0.35, m.size * 0.22, 0, 0, Math.PI * 2);
    swatCtx.fill();
    swatCtx.fillStyle = "#e8c56a";
    swatCtx.beginPath();
    swatCtx.arc(-2, -1, 1.2, 0, Math.PI * 2);
    swatCtx.arc(2, -1, 1.2, 0, Math.PI * 2);
    swatCtx.fill();
    swatCtx.restore();
  }
  mosquitoes = mosquitoes.filter((m) => m.x > -40 && m.x < w + 40 && m.y > -20 && m.y < h + 20);

  for (let i = swatFx.length - 1; i >= 0; i--) {
    const f = swatFx[i];
    f.life -= 0.05;
    if (f.life <= 0) {
      swatFx.splice(i, 1);
      continue;
    }
    swatCtx.globalAlpha = f.life;
    if (f.kind === "splat") {
      swatCtx.fillStyle = "#8a3a3a";
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        swatCtx.beginPath();
        swatCtx.ellipse(
          f.x + Math.cos(a) * 6 * (1 - f.life),
          f.y + Math.sin(a) * 5 * (1 - f.life),
          3,
          2,
          a,
          0,
          Math.PI * 2
        );
        swatCtx.fill();
      }
      if (f.combo >= 2) {
        swatCtx.fillStyle = "#f0c66a";
        swatCtx.font = "700 16px 'Outfit', sans-serif";
        swatCtx.fillText(`×${f.combo}`, f.x + 10, f.y - 10);
      }
    } else {
      const missR = (f.r || 16) * (1.15 - f.life * 0.35);
      swatCtx.strokeStyle = "rgba(230,238,248,.4)";
      swatCtx.lineWidth = 2;
      swatCtx.beginPath();
      swatCtx.arc(f.x, f.y, missR, 0, Math.PI * 2);
      swatCtx.stroke();
    }
    swatCtx.globalAlpha = 1;
  }

  if (swatPointer.inside || swatSwing > 0 || swatImpact > 0 || swatPreview > 0) {
    drawSwatterCursor();
  } else if (!swatPointer.inside && swatSwing <= 0 && swatImpact <= 0) {
    swatCanvas?.classList.add("is-idle");
  }
}

function loopSwat() {
  if (activeTool !== "swat" || document.hidden) {
    swatRaf = 0;
    return;
  }
  swatSpawnAcc += 1;
  const mosqMax = isLiteAnim() ? 5 : 8;
  if (swatSpawnAcc > 60 && mosquitoes.length < mosqMax) {
    swatSpawnAcc = 0;
    spawnMosquito();
    if (!isLiteAnim() && Math.random() < 0.35) spawnMosquito();
  }
  drawSwat();
  swatRaf = requestAnimationFrame(loopSwat);
}

function startSwat() {
  resizeSwat();
  syncSwatPickers();
  updateSwatStat();
  if (!swatPointer.seen) previewSwatter();
  else swatCanvas?.classList.toggle("is-idle", !swatPointer.inside);
  if (!mosquitoes.length) {
    spawnMosquito();
    spawnMosquito();
    spawnMosquito();
  }
  if (!swatRaf) swatRaf = requestAnimationFrame(loopSwat);
}

function stopSwat() {
  cancelAnimationFrame(swatRaf);
  swatRaf = 0;
  swatPointer.inside = false;
  swatCanvas?.classList.add("is-idle");
}

swatCanvas?.addEventListener("pointerdown", (e) => {
  const { x, y } = swatPointerFromEvent(e);
  swatPointer.x = x;
  swatPointer.y = y;
  swatPointer.inside = true;
  swatPointer.seen = true;
  swatCanvas.classList.remove("is-idle");
  swatCanvas.setPointerCapture?.(e.pointerId);
  swatSwingDir = e.clientX > (swatCanvas.getBoundingClientRect().left + swatCanvas.getBoundingClientRect().width / 2) ? -1 : 1;
  swatSwing = 1;
  swatPreview = 0;
  sfx(playWhoosh, 0.75 + Math.random() * 0.2);
  // hit at swatter head (drawn above the grip / pointer)
  swatAt(x, y - swatHeadLift());
});
swatCanvas?.addEventListener("pointermove", (e) => {
  const { x, y } = swatPointerFromEvent(e);
  swatPointer.x = x;
  swatPointer.y = y;
  swatPointer.inside = true;
  swatPointer.seen = true;
  swatCanvas.classList.remove("is-idle");
});
swatCanvas?.addEventListener("pointerenter", () => {
  swatPointer.inside = true;
  swatPointer.seen = true;
  swatCanvas.classList.remove("is-idle");
});
swatCanvas?.addEventListener("pointerleave", () => {
  swatPointer.inside = false;
  if (swatSwing <= 0 && swatImpact <= 0 && swatPreview <= 0) swatCanvas.classList.add("is-idle");
});
swatCanvas?.addEventListener("pointerup", (e) => {
  try {
    swatCanvas.releasePointerCapture?.(e.pointerId);
  } catch (_) {
    /* already released */
  }
});
swatCanvas?.addEventListener("pointercancel", () => {
  swatPointer.inside = false;
  if (swatSwing <= 0 && swatImpact <= 0 && swatPreview <= 0) swatCanvas.classList.add("is-idle");
});
swatStylesEl?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-swat-style]");
  if (btn) setSwatStyle(btn.dataset.swatStyle);
});
swatSizesEl?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-swat-size]");
  if (btn) setSwatSize(btn.dataset.swatSize);
});
document.getElementById("swatClear")?.addEventListener("click", () => {
  mosquitoes = [];
  swatFx = [];
  swatCombo = 0;
  if (swatHint) swatHint.textContent = "清场了，新蚊子马上到";
  updateSwatStat();
  sfx(playWhoosh, 1);
});
syncSwatPickers();

/* —— 机械键盘 —— */
const KEYS_KEY = "pianke-keys-total";
let keysTotal = Number(localStorage.getItem(KEYS_KEY) || 0) || 0;
const keysBoard = document.getElementById("keysBoard");
const keysStat = document.getElementById("keysStat");
const keysHint = document.getElementById("keysHint");
const keysComboEl = document.getElementById("keysCombo");
const keysTypeLine = document.getElementById("keysTypeLine");
const KEY_LAYOUT = [
  { keys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"], offset: "" },
  { keys: ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"], offset: "" },
  { keys: ["A", "S", "D", "F", "G", "H", "J", "K", "L"], offset: "is-offset" },
  { keys: ["Z", "X", "C", "V", "B", "N", "M"], offset: "is-offset-more" },
  { keys: ["␣", "⏎"], offset: "is-bottom" },
];
const KEY_GLOWS = ["#c9a66b", "#6f9e9a", "#e07a4a", "#7a9fc4", "#d4849a", "#e0b45a", "#8fd4c8", "#c4b0e8"];
const KEY_SWITCH_HINT = {
  blue: "青轴 · 清脆咔哒",
  brown: "茶轴 · 段落感",
  red: "红轴 · 顺滑线性",
  silent: "静音轴 · 办公室友好",
};
const KEY_LIGHT_HINT = {
  reactive: "反应灯 · 敲哪亮哪",
  rainbow: "彩虹灯 · 整板炫彩",
  wave: "波浪灯 · 颜色慢慢游",
  breath: "呼吸灯 · 整板一起亮暗",
  ripple: "涟漪灯 · 从敲点散开",
};
const WASD = new Set(["W", "A", "S", "D"]);
let keysSwitch = "blue";
let keysLight = "reactive";
let keysBuilt = false;
let keysCombo = 0;
let keysComboTimer = 0;
let keysMashTimer = 0;
let keysTyped = "";
let keysWasdOn = false;

function updateKeysStat() {
  if (keysStat) keysStat.textContent = `敲了 ${keysTotal} 下`;
}

function bumpKeysCombo() {
  keysCombo += 1;
  if (!keysComboEl) return;
  if (keysCombo < 4) {
    keysComboEl.hidden = true;
    return;
  }
  keysComboEl.hidden = false;
  keysComboEl.textContent =
    keysCombo >= 20 ? `狂敲 ×${keysCombo}！` : keysCombo >= 10 ? `连敲 ×${keysCombo}` : `连敲 ×${keysCombo}`;
  keysComboEl.classList.toggle("is-hot", keysCombo >= 10);
  clearTimeout(keysComboTimer);
  keysComboTimer = setTimeout(() => {
    keysCombo = 0;
    keysComboEl.hidden = true;
    keysComboEl.classList.remove("is-hot");
  }, 900);
}

function appendKeysType(label) {
  if (!keysTypeLine) return;
  const ch = label === " " ? "·" : label === "Enter" || label === "⏎" ? "↵" : label;
  keysTyped = (keysTyped + ch).slice(-28);
  keysTypeLine.textContent = keysTyped;
}

function keyGlowFor(el, indexHint = 0) {
  if (keysLight === "rainbow" || keysLight === "wave") {
    return KEY_GLOWS[(keysTotal + indexHint) % KEY_GLOWS.length];
  }
  if (keysLight === "breath") return KEY_GLOWS[2];
  return KEY_GLOWS[(Math.random() * KEY_GLOWS.length) | 0];
}

function rippleFromKey(el) {
  if (!keysBoard || keysLight !== "ripple") return;
  const all = [...keysBoard.querySelectorAll(".keycap")];
  const origin = el.getBoundingClientRect();
  const ox = origin.left + origin.width / 2;
  const oy = origin.top + origin.height / 2;
  all.forEach((k) => {
    if (k === el) return;
    const r = k.getBoundingClientRect();
    const dx = r.left + r.width / 2 - ox;
    const dy = r.top + r.height / 2 - oy;
    const dist = Math.hypot(dx, dy);
    const delay = Math.min(280, dist * 0.45);
    const glow = KEY_GLOWS[((dist / 40) | 0) % KEY_GLOWS.length];
    setTimeout(() => {
      k.style.setProperty("--glow", glow);
      k.classList.add("is-ripple");
      setTimeout(() => k.classList.remove("is-ripple"), 220);
    }, delay);
  });
}

function pressKeyEl(el, fromKeyboard) {
  if (!el) return;
  el.classList.remove("is-press");
  void el.offsetWidth;
  el.classList.add("is-press");
  const glow = keyGlowFor(el, keysTotal);
  el.style.setProperty("--glow", glow);
  if (keysLight === "reactive" || keysLight === "ripple") {
    el.classList.add("is-lit");
  }
  const pitch =
    keysSwitch === "blue" ? 1.05 + Math.random() * 0.25 : keysSwitch === "silent" ? 0.75 + Math.random() * 0.2 : 0.85 + Math.random() * 0.3;
  sfx(playKey, pitch, keysSwitch);
  keysTotal += 1;
  localStorage.setItem(KEYS_KEY, String(keysTotal));
  updateKeysStat();
  bumpKeysCombo();
  const label = el.dataset.key === " " ? " " : el.dataset.key === "Enter" ? "⏎" : el.dataset.key;
  appendKeysType(label);
  if (fromKeyboard && keysHint) keysHint.textContent = `实体键 · ${el.dataset.label || el.dataset.key}`;
  rippleFromKey(el);
  setTimeout(() => el.classList.remove("is-press"), 150);
}

function buildKeys() {
  if (!keysBoard) return;
  keysBoard.innerHTML = "";
  keysBoard.dataset.light = keysLight;
  keysBoard.dataset.switch = keysSwitch;
  KEY_LAYOUT.forEach((row, ri) => {
    const rowEl = document.createElement("div");
    rowEl.className = `keys-row${row.offset ? ` ${row.offset}` : ""}`;
    row.keys.forEach((label, ki) => {
      const key = document.createElement("button");
      key.type = "button";
      const isSpace = label === "␣";
      const isEnter = label === "⏎";
      key.className = `keycap${isSpace ? " keycap-space" : ""}${isEnter ? " keycap-enter" : ""}`;
      key.dataset.key = isSpace ? " " : isEnter ? "Enter" : label;
      key.dataset.label = isSpace ? "space" : isEnter ? "enter" : label;
      key.dataset.row = String(ri);
      key.dataset.col = String(ki);
      key.textContent = isSpace ? "space" : isEnter ? "enter" : label;
      if (WASD.has(label)) key.classList.add("keycap-wasd");
      key.style.setProperty("--glow", KEY_GLOWS[(ri * 3 + ki) % KEY_GLOWS.length]);
      key.style.setProperty("--wave-i", String(ri * 10 + ki));
      key.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        pressKeyEl(key, false);
      });
      rowEl.appendChild(key);
    });
    keysBoard.appendChild(rowEl);
  });
  keysBuilt = true;
  syncKeysLightClass();
  syncKeysWasd();
  updateKeysStat();
}

function syncKeysLightClass() {
  if (!keysBoard) return;
  keysBoard.dataset.light = keysLight;
  keysBoard.classList.toggle("is-rainbow", keysLight === "rainbow");
  keysBoard.classList.toggle("is-wave", keysLight === "wave");
  keysBoard.classList.toggle("is-breath", keysLight === "breath");
  keysBoard.classList.toggle("is-ripple-mode", keysLight === "ripple");
}

function syncKeysWasd() {
  keysBoard?.classList.toggle("is-wasd", keysWasdOn);
}

function setKeysSwitch(id) {
  keysSwitch = id;
  keysBoard.dataset.switch = id;
  document.querySelectorAll("#keysSwitches .chip").forEach((c) => {
    c.classList.toggle("is-active", c.dataset.keySwitch === id);
  });
  if (keysHint) keysHint.textContent = KEY_SWITCH_HINT[id] || "";
  sfx(playClick, 1);
}

function setKeysLight(id) {
  keysLight = id;
  syncKeysLightClass();
  document.querySelectorAll("#keysLights .chip").forEach((c) => {
    c.classList.toggle("is-active", c.dataset.keyLight === id);
  });
  if (keysHint) keysHint.textContent = KEY_LIGHT_HINT[id] || "";
  sfx(playDing, 1.05);
}

function mashKeys(count = 14) {
  if (!keysBoard || activeTool !== "keys") return;
  const caps = [...keysBoard.querySelectorAll(".keycap")];
  if (!caps.length) return;
  let i = 0;
  clearTimeout(keysMashTimer);
  if (keysHint) keysHint.textContent = "乱敲中…";
  const tick = () => {
    if (activeTool !== "keys" || i >= count) {
      if (keysHint) keysHint.textContent = `乱敲完了 · 共 ${count} 下`;
      return;
    }
    const el = caps[(Math.random() * caps.length) | 0];
    pressKeyEl(el, false);
    i += 1;
    keysMashTimer = setTimeout(tick, 55 + Math.random() * 70);
  };
  tick();
}

document.getElementById("keysSwitches")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-key-switch]");
  if (!btn) return;
  setKeysSwitch(btn.dataset.keySwitch);
});
document.getElementById("keysLights")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-key-light]");
  if (!btn) return;
  setKeysLight(btn.dataset.keyLight);
});
document.getElementById("keysMash")?.addEventListener("click", () => mashKeys(12 + ((Math.random() * 10) | 0)));
document.getElementById("keysWasd")?.addEventListener("click", () => {
  keysWasdOn = !keysWasdOn;
  syncKeysWasd();
  if (keysHint) keysHint.textContent = keysWasdOn ? "WASD 高亮开 · 像开黑" : "WASD 高亮关";
  sfx(playClick, 1.1);
  if (keysWasdOn) {
    ["W", "A", "S", "D"].forEach((k, i) => {
      setTimeout(() => {
        const el = keysBoard?.querySelector(`.keycap[data-key="${k}"]`);
        if (el) pressKeyEl(el, false);
      }, i * 70);
    });
  }
});
document.getElementById("keysReset")?.addEventListener("click", () => {
  clearTimeout(keysMashTimer);
  keysBoard?.querySelectorAll(".keycap").forEach((k) => {
    k.classList.remove("is-press", "is-lit", "is-ripple");
  });
  keysWasdOn = false;
  keysTyped = "";
  keysCombo = 0;
  if (keysTypeLine) keysTypeLine.textContent = "";
  if (keysComboEl) {
    keysComboEl.hidden = true;
    keysComboEl.classList.remove("is-hot");
  }
  syncKeysWasd();
  setKeysLight("reactive");
  if (keysHint) keysHint.textContent = "灯灭了，字也清了";
  sfx(playClick, 0.8);
});

window.addEventListener("keydown", (e) => {
  if (activeTool !== "keys" || !keysBoard) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.repeat) return;
  let k = "";
  if (e.key === " ") k = " ";
  else if (e.key === "Enter") k = "Enter";
  else if (e.key.length === 1) k = e.key.toUpperCase();
  if (!k) return;
  const el = keysBoard.querySelector(`.keycap[data-key="${k}"]`);
  if (el) {
    e.preventDefault();
    pressKeyEl(el, true);
  }
});

/* boot */
const params = new URLSearchParams(location.search);
const start = params.get("tool");
const bootTool = TOOLS.some((t) => t.id === start) ? start : "dandelion";
renderGallery();
switchTool(bootTool, { scroll: Boolean(start) });
ventReady = true;
syncVentPickerMaxHeight();
requestAnimationFrame(syncVentPickerMaxHeight);
updatePunchStat();
updateFishMeta();
updateShakeStat();
updateDiceStat();
updatePeelStat();
updateIceStat();
updateDominoStat();
updateDandeStat();
updateSwatStat();
updateKeysStat();
