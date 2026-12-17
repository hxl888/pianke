/** Shared Web Audio helpers for 发泄片刻 */

export function createAudioContext() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  return new Ctx();
}

export async function ensureRunning(ctx) {
  if (ctx.state === "suspended") {
    await ctx.resume();
  }
}

/** Random in [a, b) — used for per-hit sonic variation */
export function rand(a = 0, b = 1) {
  return a + Math.random() * (b - a);
}

/** Multiply a value by 1 ± amount (e.g. vary(1, 0.08) → ~0.92–1.08) */
export function vary(value, amount = 0.08) {
  return value * (1 + (Math.random() * 2 - 1) * amount);
}

/** Colored noise buffer (white / pink / brown) */
export function makeNoiseBuffer(ctx, seconds = 2, color = "white") {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  if (color === "white") {
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  } else if (color === "pink") {
    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
  } else {
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (last + 0.02 * white) / 1.02;
      last = data[i];
      data[i] *= 3.5;
    }
  }
  return buffer;
}

function addChirp(data, sr, startSec, opts) {
  const {
    freq = 2200,
    dur = 0.12,
    style = "up",
    amp = 0.28,
    vibrato = 0,
  } = opts;
  const start = Math.floor(startSec * sr);
  const len = Math.floor(dur * sr);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    if (start + i >= data.length) break;
    const p = i / len;
    const env = Math.sin(Math.PI * Math.min(1, p * 1.05));
    let f = freq;
    if (style === "up") f = freq * (1 + 0.45 * p);
    else if (style === "down") f = freq * (1 - 0.5 * p);
    else if (style === "trill") f = freq * (1 + 0.12 * Math.sin(p * Math.PI * 18));
    else if (style === "wobble") f = freq * (1 + 0.2 * Math.sin(p * Math.PI * 6));
    else if (style === "flat") f = freq;
    if (vibrato) f *= 1 + vibrato * Math.sin((i / sr) * Math.PI * 2 * 35);
    phase += (2 * Math.PI * f) / sr;
    data[start + i] += Math.sin(phase) * env * amp;
  }
}

function makePatternBuffer(ctx, seconds, paint) {
  const sr = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, Math.floor(sr * seconds), sr);
  const data = buffer.getChannelData(0);
  paint(data, sr, seconds);
  // soft peak normalize
  let peak = 0.0001;
  for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i]));
  const norm = Math.min(1, 0.9 / peak);
  for (let i = 0; i < data.length; i++) data[i] *= norm;
  return buffer;
}

function makeBirdBuffer(ctx, kind) {
  return makePatternBuffer(ctx, 5.5, (data, sr, seconds) => {
    const rand = (a, b) => a + Math.random() * (b - a);
    if (kind === "sparrow") {
      for (let t = 0.2; t < seconds - 0.4; t += rand(0.45, 1.1)) {
        const base = rand(2800, 3600);
        addChirp(data, sr, t, { freq: base, dur: 0.07, style: "up", amp: 0.22 });
        addChirp(data, sr, t + 0.08, { freq: base * 0.92, dur: 0.06, style: "down", amp: 0.18 });
        if (Math.random() > 0.45) {
          addChirp(data, sr, t + 0.16, { freq: base * 1.05, dur: 0.05, style: "flat", amp: 0.14 });
        }
      }
    } else if (kind === "cuckoo") {
      for (let t = 0.4; t < seconds - 0.8; t += rand(1.4, 2.2)) {
        addChirp(data, sr, t, { freq: 680, dur: 0.22, style: "flat", amp: 0.32, vibrato: 0.02 });
        addChirp(data, sr, t + 0.28, { freq: 520, dur: 0.28, style: "down", amp: 0.3 });
      }
    } else if (kind === "owl") {
      for (let t = 0.5; t < seconds - 1; t += rand(1.8, 2.8)) {
        addChirp(data, sr, t, { freq: 320, dur: 0.35, style: "wobble", amp: 0.34, vibrato: 0.04 });
        addChirp(data, sr, t + 0.42, { freq: 280, dur: 0.4, style: "down", amp: 0.28 });
      }
    } else if (kind === "lark") {
      for (let t = 0.15; t < seconds - 0.5; t += rand(0.7, 1.3)) {
        const base = rand(2400, 3200);
        for (let k = 0; k < 5; k++) {
          addChirp(data, sr, t + k * 0.055, {
            freq: base * (1 + k * 0.08),
            dur: 0.05,
            style: "up",
            amp: 0.16 - k * 0.015,
          });
        }
      }
    } else if (kind === "dove") {
      for (let t = 0.3; t < seconds - 0.7; t += rand(1.2, 2)) {
        addChirp(data, sr, t, { freq: 420, dur: 0.45, style: "wobble", amp: 0.26, vibrato: 0.06 });
        addChirp(data, sr, t + 0.5, { freq: 380, dur: 0.35, style: "down", amp: 0.2 });
      }
    } else if (kind === "forestBirds") {
      for (let t = 0.1; t < seconds - 0.3; t += rand(0.25, 0.7)) {
        const pick = Math.random();
        if (pick < 0.35) {
          addChirp(data, sr, t, { freq: rand(2500, 4000), dur: 0.08, style: "trill", amp: 0.16 });
        } else if (pick < 0.65) {
          addChirp(data, sr, t, { freq: rand(1800, 2600), dur: 0.1, style: "up", amp: 0.14 });
          addChirp(data, sr, t + 0.1, { freq: rand(2000, 2800), dur: 0.08, style: "down", amp: 0.12 });
        } else {
          addChirp(data, sr, t, { freq: rand(900, 1400), dur: 0.18, style: "flat", amp: 0.12 });
        }
      }
    } else if (kind === "dawnChorus") {
      for (let t = 0.05; t < seconds - 0.2; t += rand(0.12, 0.35)) {
        addChirp(data, sr, t, {
          freq: rand(1600, 4200),
          dur: rand(0.05, 0.14),
          style: ["up", "down", "trill"][Math.floor(Math.random() * 3)],
          amp: rand(0.08, 0.18),
        });
      }
    }
  });
}

function makeInsectBuffer(ctx, kind) {
  return makePatternBuffer(ctx, kind === "cicada" ? 2.2 : 3.5, (data, sr, seconds) => {
    if (kind === "crickets") {
      for (let t = 0.05; t < seconds; t += 0.085 + Math.random() * 0.04) {
        addChirp(data, sr, t, {
          freq: 4500 + Math.random() * 800,
          dur: 0.028,
          style: "flat",
          amp: 0.12 + Math.random() * 0.06,
        });
      }
      // second quieter layer
      for (let t = 0.2; t < seconds; t += 0.11 + Math.random() * 0.05) {
        addChirp(data, sr, t, {
          freq: 3800 + Math.random() * 500,
          dur: 0.022,
          style: "flat",
          amp: 0.07,
        });
      }
    } else if (kind === "cicada") {
      for (let i = 0; i < data.length; i++) {
        const t = i / sr;
        const buzz = Math.sin(2 * Math.PI * 4200 * t) * 0.35 + Math.sin(2 * Math.PI * 5100 * t) * 0.2;
        const trem = 0.55 + 0.45 * Math.sin(2 * Math.PI * 8.5 * t);
        const slow = 0.7 + 0.3 * Math.sin(2 * Math.PI * 0.55 * t);
        data[i] = buzz * trem * slow * 0.22;
      }
    } else if (kind === "frogs") {
      for (let t = 0.3; t < seconds - 0.4; t += 0.7 + Math.random() * 0.9) {
        addChirp(data, sr, t, { freq: 180 + Math.random() * 40, dur: 0.16, style: "down", amp: 0.4 });
        addChirp(data, sr, t + 0.18, { freq: 140 + Math.random() * 30, dur: 0.2, style: "wobble", amp: 0.32 });
      }
    } else if (kind === "nightBugs") {
      for (let t = 0.05; t < seconds; t += 0.05 + Math.random() * 0.08) {
        addChirp(data, sr, t, {
          freq: 5200 + Math.random() * 1800,
          dur: 0.015 + Math.random() * 0.02,
          style: "flat",
          amp: 0.05 + Math.random() * 0.06,
        });
      }
      for (let t = 0.4; t < seconds; t += 1.1 + Math.random()) {
        addChirp(data, sr, t, { freq: 900, dur: 0.12, style: "down", amp: 0.1 });
      }
    }
  });
}

function makeLeavesBuffer(ctx) {
  return makePatternBuffer(ctx, 2.5, (data, sr) => {
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.03 * white) / 1.03;
      const crackle = Math.random() > 0.992 ? (Math.random() * 2 - 1) * 0.5 : 0;
      data[i] = last * 2.2 + crackle;
    }
  });
}

function makeSnowBuffer(ctx) {
  return makePatternBuffer(ctx, 2.5, (data) => {
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.01 * white) / 1.01;
      data[i] = last * 1.6;
    }
  });
}

/**
 * Build a looping ambient track node graph.
 * Returns { gain, start, stop, setLevel }
 */
export function createAmbientTrack(ctx, destination, type) {
  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.connect(destination);

  const nodes = [];
  let started = false;

  const connectNoise = (color, filterType, freq, q = 1, dest = gain) => {
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(ctx, 2.5, color);
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    filter.Q.value = q;
    src.connect(filter);
    filter.connect(dest);
    nodes.push(src);
    return { src, filter };
  };

  const connectBuffer = (buffer, filterType, freq, q = 1) => {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    filter.Q.value = q;
    src.connect(filter);
    filter.connect(gain);
    nodes.push(src);
    return { src, filter };
  };

  switch (type) {
    case "rain": {
      connectNoise("white", "bandpass", 1200, 0.7);
      connectNoise("pink", "lowpass", 800, 0.5);
      break;
    }
    case "softRain": {
      connectNoise("pink", "bandpass", 900, 0.55);
      connectNoise("white", "lowpass", 600, 0.4);
      break;
    }
    case "heavyRain": {
      connectNoise("white", "bandpass", 1400, 0.85);
      connectNoise("pink", "lowpass", 1000, 0.7);
      connectNoise("brown", "lowpass", 250, 0.5);
      break;
    }
    case "thunder": {
      const { filter } = connectNoise("brown", "lowpass", 180, 0.8);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 80;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      nodes.push(lfo);
      break;
    }
    case "waves": {
      const wet = ctx.createGain();
      wet.gain.value = 0.7;
      const src = ctx.createBufferSource();
      src.buffer = makeNoiseBuffer(ctx, 2.5, "pink");
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 500;
      filter.Q.value = 0.6;
      src.connect(filter);
      filter.connect(wet);
      wet.connect(gain);
      const lfo = ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = 0.12;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.28;
      lfo.connect(lfoGain);
      lfoGain.connect(wet.gain);
      nodes.push(src, lfo);
      break;
    }
    case "wind": {
      connectNoise("pink", "bandpass", 400, 0.4);
      break;
    }
    case "winterWind": {
      connectNoise("pink", "bandpass", 280, 0.35);
      connectNoise("brown", "lowpass", 160, 0.6);
      const { filter } = connectNoise("white", "highpass", 2200, 0.4);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.08;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 400;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      nodes.push(lfo);
      break;
    }
    case "fire": {
      connectNoise("pink", "highpass", 600, 0.5);
      connectNoise("brown", "lowpass", 200, 0.8);
      break;
    }
    case "stream": {
      connectNoise("white", "bandpass", 900, 1.2);
      connectNoise("pink", "highpass", 1500, 0.6);
      break;
    }
    case "waterfall": {
      connectNoise("white", "bandpass", 1100, 0.9);
      connectNoise("pink", "lowpass", 1800, 0.5);
      connectNoise("brown", "lowpass", 300, 0.5);
      break;
    }
    case "leaves": {
      connectBuffer(makeLeavesBuffer(ctx), "bandpass", 1800, 0.7);
      connectNoise("pink", "bandpass", 600, 0.4);
      break;
    }
    case "snow": {
      connectBuffer(makeSnowBuffer(ctx), "lowpass", 700, 0.5);
      connectNoise("pink", "lowpass", 400, 0.4);
      break;
    }
    case "pink": {
      connectNoise("pink", "lowpass", 4000, 0.5);
      break;
    }
    case "brown": {
      connectNoise("brown", "lowpass", 800, 0.5);
      break;
    }
    case "white": {
      connectNoise("white", "lowpass", 6000, 0.4);
      break;
    }
    case "sparrow":
    case "cuckoo":
    case "owl":
    case "lark":
    case "dove":
    case "forestBirds":
    case "dawnChorus": {
      connectBuffer(makeBirdBuffer(ctx, type), "bandpass", type === "owl" || type === "dove" || type === "cuckoo" ? 1200 : 3500, 0.7);
      break;
    }
    case "crickets": {
      connectBuffer(makeInsectBuffer(ctx, "crickets"), "bandpass", 4500, 1.2);
      break;
    }
    case "cicada": {
      connectBuffer(makeInsectBuffer(ctx, "cicada"), "bandpass", 4500, 0.8);
      break;
    }
    case "frogs": {
      connectBuffer(makeInsectBuffer(ctx, "frogs"), "lowpass", 800, 0.6);
      break;
    }
    case "nightBugs": {
      connectBuffer(makeInsectBuffer(ctx, "nightBugs"), "highpass", 2000, 0.5);
      break;
    }
    default:
      connectNoise("white", "lowpass", 2000, 0.5);
  }

  return {
    gain,
    start() {
      if (started) return;
      started = true;
      const t = ctx.currentTime;
      nodes.forEach((n) => {
        try {
          n.start(t);
        } catch (_) {
          /* already started */
        }
      });
    },
    stop() {
      nodes.forEach((n) => {
        try {
          n.stop();
        } catch (_) {
          /* */
        }
      });
      started = false;
    },
    setLevel(level, fade = 0.15) {
      const t = ctx.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(gain.gain.value, t);
      gain.gain.linearRampToValueAtTime(Math.max(0, Math.min(1, level)), t + fade);
    },
  };
}

/** Soft ambient bed for breathe page (maps scene-ish kinds → ambient tracks) */
export function createSoftBed(ctx, destination, kind = "rain") {
  const map = {
    rain: "softRain",
    softRain: "softRain",
    sea: "waves",
    ocean: "waves",
    waves: "waves",
    wind: "wind",
    fire: "fire",
    candle: "fire",
    forest: "stream",
    stream: "stream",
    birds: "forestBirds",
    dawn: "dawnChorus",
    night: "nightBugs",
    void: "brown",
    pink: "pink",
    brown: "brown",
  };
  return createAmbientTrack(ctx, destination, map[kind] || "softRain");
}

/** Bubble pop click */
export function playPop(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.1);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 900 * p;
  filter.Q.value = rand(1.6, 2.6);
  osc.type = "triangle";
  osc.frequency.setValueAtTime(420 * p, t);
  osc.frequency.exponentialRampToValueAtTime(80 * p, t + rand(0.06, 0.1));
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.28, 0.4), t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  osc.start(t);
  osc.stop(t + 0.14);
}

/** Soft paper rustle / shred */
export function playShred(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const dur = rand(0.22, 0.38);
  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, dur, Math.random() > 0.5 ? "white" : "pink");
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 1800 * p;
  filter.Q.value = rand(0.6, 1.2);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.22, 0.34), t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  src.start(t);
  src.stop(t + dur + 0.02);
}

/**
 * Glass crack / smash — high-pass shatter + random glass tinkles.
 * pitch & heavy control brightness / body.
 */
export function playCrack(ctx, destination, pitch = 1, heavy = false) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const master = ctx.createGain();
  master.gain.value = heavy ? 1.05 : 0.92;
  master.connect(destination);

  const burstDur = heavy ? rand(0.22, 0.34) : rand(0.12, 0.2);
  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, burstDur, "white");
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = (heavy ? 1600 : 2400) * p;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(heavy ? rand(0.42, 0.55) : rand(0.32, 0.45), t + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + burstDur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start(t);
  src.stop(t + burstDur + 0.02);

  // Falling glass shards (tiny sine tinkles)
  const tinkles = heavy ? 4 + ((Math.random() * 3) | 0) : 2 + ((Math.random() * 2) | 0);
  for (let i = 0; i < tinkles; i++) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const f0 = rand(1800, 5200) * p;
    const delay = i * rand(0.012, 0.028);
    osc.type = Math.random() > 0.4 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(f0, t + delay);
    osc.frequency.exponentialRampToValueAtTime(f0 * rand(0.55, 0.85), t + delay + rand(0.06, 0.14));
    g.gain.setValueAtTime(0.0001, t + delay);
    g.gain.exponentialRampToValueAtTime(rand(0.04, 0.11), t + delay + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + delay + rand(0.08, 0.18));
    osc.connect(g);
    g.connect(master);
    osc.start(t + delay);
    osc.stop(t + delay + 0.2);
  }
}

/** Soft whoosh (balloon / burn) */
export function playWhoosh(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.1);
  const dur = rand(0.32, 0.48);
  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, dur, "pink");
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(600 * p, t);
  filter.frequency.exponentialRampToValueAtTime(180 * p, t + dur * 0.88);
  filter.Q.value = rand(0.6, 1.1);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.22, 0.34), t + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  src.start(t);
  src.stop(t + dur + 0.02);
}

/**
 * Soft thud / punch — audible body (not sub-bass) + short click.
 * Earlier versions ramped to ~40Hz and vanished on laptop speakers.
 */
export function playThud(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.1);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(165 * p, t);
  osc.frequency.exponentialRampToValueAtTime(72 * p, t + 0.16);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.48, 0.62), t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t);
  osc.stop(t + 0.22);

  // Audible attack so it reads on small speakers
  const click = ctx.createBufferSource();
  click.buffer = makeNoiseBuffer(ctx, 0.04, "white");
  const hp = ctx.createBiquadFilter();
  hp.type = "bandpass";
  hp.frequency.value = 900 * p;
  hp.Q.value = 1.2;
  const cg = ctx.createGain();
  cg.gain.setValueAtTime(0.0001, t);
  cg.gain.exponentialRampToValueAtTime(rand(0.14, 0.22), t + 0.002);
  cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
  click.connect(hp);
  hp.connect(cg);
  cg.connect(master);
  click.start(t);
  click.stop(t + 0.05);
}

/**
 * Drum pad voices (0–5): kick, low tom, snare, mid tom, high tom, rim/clap.
 * Bass pads stay speaker-audible (no sub-40Hz bury). Each hit jitters pitch/timbre.
 */
export function playDrum(ctx, destination, voice = 0, pitch = 1) {
  const t = ctx.currentTime;
  // Keep pitch near 1 so low voices don't vanish on laptop speakers
  const p = Math.max(0.82, Math.min(1.45, vary(pitch, 0.08)));
  const v = ((voice % 6) + 6) % 6;
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  if (v === 0) {
    // Kick — audible body (~90–180Hz) + mid thud + beater click
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(rand(175, 210) * p, t);
    osc.frequency.exponentialRampToValueAtTime(rand(78, 98) * p, t + 0.16);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(rand(0.72, 0.9), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 0.26);

    const body = ctx.createOscillator();
    const bg = ctx.createGain();
    body.type = "triangle";
    body.frequency.setValueAtTime(rand(110, 140) * p, t);
    body.frequency.exponentialRampToValueAtTime(rand(60, 78) * p, t + 0.12);
    bg.gain.setValueAtTime(0.0001, t);
    bg.gain.exponentialRampToValueAtTime(rand(0.28, 0.4), t + 0.006);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    body.connect(bg);
    bg.connect(master);
    body.start(t);
    body.stop(t + 0.18);

    const n = ctx.createBufferSource();
    n.buffer = makeNoiseBuffer(ctx, 0.05, "white");
    const nf = ctx.createBiquadFilter();
    nf.type = "bandpass";
    nf.frequency.value = rand(900, 1400) * p;
    nf.Q.value = rand(0.8, 1.4);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(rand(0.32, 0.45), t + 0.002);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    n.connect(nf);
    nf.connect(ng);
    ng.connect(master);
    n.start(t);
    n.stop(t + 0.055);
    return;
  }

  if (v === 1) {
    // Low tom — warm shell + partial (stays above ~100Hz end)
    const f0 = rand(230, 280) * p;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc2.type = "triangle";
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(f0 * 0.62, t + 0.22);
    osc2.frequency.setValueAtTime(f0 * 1.48, t);
    osc2.frequency.exponentialRampToValueAtTime(f0 * 0.85, t + 0.16);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(rand(0.55, 0.7), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    osc.connect(g);
    osc2.connect(g);
    g.connect(master);
    osc.start(t);
    osc2.start(t);
    osc.stop(t + 0.32);
    osc2.stop(t + 0.22);

    const tip = ctx.createBufferSource();
    tip.buffer = makeNoiseBuffer(ctx, 0.035, "white");
    const tf = ctx.createBiquadFilter();
    tf.type = "bandpass";
    tf.frequency.value = rand(700, 1100) * p;
    const tg = ctx.createGain();
    tg.gain.setValueAtTime(0.0001, t);
    tg.gain.exponentialRampToValueAtTime(rand(0.18, 0.28), t + 0.002);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    tip.connect(tf);
    tf.connect(tg);
    tg.connect(master);
    tip.start(t);
    tip.stop(t + 0.04);
    return;
  }

  if (v === 2) {
    // Snare — noise crack + short body
    const noise = ctx.createBufferSource();
    noise.buffer = makeNoiseBuffer(ctx, 0.16, "white");
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = rand(1600, 2400) * p;
    bp.Q.value = rand(0.7, 1.3);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(rand(0.45, 0.58), t + 0.004);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + rand(0.1, 0.16));
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(master);
    noise.start(t);
    noise.stop(t + 0.18);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(rand(180, 220) * p, t);
    osc.frequency.exponentialRampToValueAtTime(90 * p, t + 0.08);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.28, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 0.12);
    return;
  }

  if (v === 3) {
    // Mid tom
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const f0 = rand(300, 370) * p;
    osc.type = "sine";
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(f0 * 0.58, t + 0.16);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(rand(0.45, 0.58), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 0.24);
    return;
  }

  if (v === 4) {
    // High tom / bongo
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const g = ctx.createGain();
    const f0 = rand(420, 520) * p;
    osc.type = "sine";
    osc2.type = "triangle";
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(f0 * 0.62, t + 0.12);
    osc2.frequency.setValueAtTime(f0 * 1.5, t);
    osc2.frequency.exponentialRampToValueAtTime(f0 * 0.9, t + 0.1);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(rand(0.35, 0.48), t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    osc.connect(g);
    osc2.connect(g);
    g.connect(master);
    osc.start(t);
    osc2.start(t);
    osc.stop(t + 0.2);
    osc2.stop(t + 0.2);
    return;
  }

  // Rim / clap
  const noise = ctx.createBufferSource();
  noise.buffer = makeNoiseBuffer(ctx, 0.08, "white");
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = rand(2200, 3600) * p;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, t);
  ng.gain.exponentialRampToValueAtTime(rand(0.4, 0.55), t + 0.002);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + rand(0.04, 0.07));
  noise.connect(hp);
  hp.connect(ng);
  ng.connect(master);
  noise.start(t);
  noise.stop(t + 0.09);
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "square";
  osc.frequency.value = rand(780, 980) * p;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.12, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  osc.connect(g);
  g.connect(master);
  osc.start(t);
  osc.stop(t + 0.06);
}

/** Rubbery squish — pitch rises with intensity (0–1) */
export function playSquish(ctx, destination, intensity = 0.5) {
  const t = ctx.currentTime;
  const i = Math.max(0.05, Math.min(1, intensity));
  const pitchJ = vary(1, 0.1);
  const osc = ctx.createOscillator();
  const noise = ctx.createBufferSource();
  noise.buffer = makeNoiseBuffer(ctx, 0.2, "pink");
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime((280 + i * 420) * pitchJ, t);
  filter.frequency.exponentialRampToValueAtTime((90 + i * 80) * pitchJ, t + 0.16);
  const gain = ctx.createGain();
  const nGain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime((160 + i * 90) * pitchJ, t);
  osc.frequency.exponentialRampToValueAtTime((55 + i * 30) * pitchJ, t + 0.14);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.22 + i * 0.28, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  nGain.gain.setValueAtTime(0.0001, t);
  nGain.gain.exponentialRampToValueAtTime(0.08 + i * 0.12, t + 0.01);
  nGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
  osc.connect(gain);
  gain.connect(destination);
  noise.connect(filter);
  filter.connect(nGain);
  nGain.connect(destination);
  osc.start(t);
  osc.stop(t + 0.2);
  noise.start(t);
  noise.stop(t + 0.2);
}

/** Soft bounce / spring release */
export function playBounce(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.1);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(180 * p, t);
  osc.frequency.exponentialRampToValueAtTime(320 * p, t + 0.05);
  osc.frequency.exponentialRampToValueAtTime(140 * p, t + 0.14);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.22, 0.32), t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  osc.connect(gain);
  gain.connect(destination);
  osc.start(t);
  osc.stop(t + 0.2);
}

/** Water drip / splash */
export function playSplash(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 900 * p;
  filter.Q.value = rand(1.2, 2.2);
  osc.type = "sine";
  osc.frequency.setValueAtTime(680 * p, t);
  osc.frequency.exponentialRampToValueAtTime(220 * p, t + rand(0.2, 0.3));
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.2, 0.3), t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  osc.start(t);
  osc.stop(t + 0.32);
}

/**
 * Wooden fish (mokugyo) — hollow wood "tok":
 * sharp tip strike + short resonant body, not a generic thud.
 */
export function playKnock(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const pitchJ = vary(pitch, 0.08);
  const master = ctx.createGain();
  master.gain.value = 0.95;
  master.connect(destination);

  // Tip strike: short filtered noise burst
  const noise = ctx.createBufferSource();
  noise.buffer = makeNoiseBuffer(ctx, 0.08, "white");
  const nFilter = ctx.createBiquadFilter();
  nFilter.type = "bandpass";
  nFilter.frequency.value = 2200 * pitchJ;
  nFilter.Q.value = rand(1.3, 2);
  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.0001, t);
  nGain.gain.exponentialRampToValueAtTime(rand(0.45, 0.6), t + 0.002);
  nGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
  noise.connect(nFilter);
  nFilter.connect(nGain);
  nGain.connect(master);
  noise.start(t);
  noise.stop(t + 0.06);

  // Hollow body: a few woody partials that ring briefly
  const partials = [
    { f: 380, type: "triangle", a: 0.38, d: 0.22 },
    { f: 620, type: "sine", a: 0.28, d: 0.18 },
    { f: 980, type: "sine", a: 0.14, d: 0.12 },
    { f: 1480, type: "triangle", a: 0.08, d: 0.08 },
  ];
  for (const part of partials) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = part.f * pitchJ;
    f.Q.value = 4.5;
    osc.type = part.type;
    osc.frequency.setValueAtTime(part.f * pitchJ, t);
    osc.frequency.exponentialRampToValueAtTime(part.f * pitchJ * 0.92, t + part.d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(part.a, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + part.d);
    osc.connect(f);
    f.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + part.d + 0.02);
  }
}

/** Soft ding / pad */
export function playDing(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.06);
  const osc = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc2.type = "sine";
  osc.frequency.value = 440 * p;
  osc2.frequency.value = 880 * p;
  const ring = rand(0.42, 0.65);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.22, 0.32), t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + ring);
  osc.connect(gain);
  osc2.connect(gain);
  gain.connect(destination);
  osc.start(t);
  osc2.start(t);
  osc.stop(t + ring);
  osc2.stop(t + ring);
}

/** Rising whistle before a firework shell opens */
export function playFireworkRise(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.14);
  const dur = rand(0.32, 0.52);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(rand(180, 280) * p, t);
  osc.frequency.exponentialRampToValueAtTime(rand(820, 1200) * p, t + dur);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(520 * p, t);
  filter.frequency.exponentialRampToValueAtTime(2600 * p, t + dur);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.08, 0.14), t + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.04);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  osc.start(t);
  osc.stop(t + dur + 0.06);
}

/**
 * Firework boom + crackle + gold chime.
 * intensity: 0.6–1.4 scales boom; built-in random crackle density.
 */
export function playFireworkBurst(ctx, destination, pitch = 1, intensity = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const i = Math.max(0.5, Math.min(1.6, intensity * vary(1, 0.1)));
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  // Mid boom (audible on laptops — not buried at 46Hz)
  const osc = ctx.createOscillator();
  const boom = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(rand(140, 200) * p, t);
  osc.frequency.exponentialRampToValueAtTime(rand(70, 95) * p, t + 0.22);
  boom.gain.setValueAtTime(0.0001, t);
  boom.gain.exponentialRampToValueAtTime(0.38 * i, t + 0.01);
  boom.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
  osc.connect(boom);
  boom.connect(master);
  osc.start(t);
  osc.stop(t + 0.3);

  // Sparkle / crackle layer
  const crackleDur = rand(0.18, 0.38) * (0.85 + i * 0.2);
  const noise = ctx.createBufferSource();
  noise.buffer = makeNoiseBuffer(ctx, crackleDur, "white");
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = rand(1200, 2200) * p;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, t);
  ng.gain.exponentialRampToValueAtTime(rand(0.16, 0.28) * i, t + 0.01);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + crackleDur);
  noise.connect(hp);
  hp.connect(ng);
  ng.connect(master);
  noise.start(t);
  noise.stop(t + crackleDur + 0.02);

  // Extra delayed crackles (fireworks scatter)
  const pops = 2 + ((Math.random() * 3) | 0);
  for (let k = 0; k < pops; k++) {
    const delay = rand(0.04, 0.18) * (k + 1) * 0.45;
    const n2 = ctx.createBufferSource();
    n2.buffer = makeNoiseBuffer(ctx, 0.05, "white");
    const f2 = ctx.createBiquadFilter();
    f2.type = "bandpass";
    f2.frequency.value = rand(1800, 4800) * p;
    f2.Q.value = rand(1, 2.5);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, t + delay);
    g2.gain.exponentialRampToValueAtTime(rand(0.06, 0.14) * i, t + delay + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.05);
    n2.connect(f2);
    f2.connect(g2);
    g2.connect(master);
    n2.start(t + delay);
    n2.stop(t + delay + 0.06);
  }

  // Gold / red festive chime (random note)
  const chimeNotes = [659, 784, 880, 988, 1175];
  const chime = ctx.createOscillator();
  const cg = ctx.createGain();
  chime.type = Math.random() > 0.5 ? "triangle" : "sine";
  chime.frequency.value = chimeNotes[(Math.random() * chimeNotes.length) | 0] * p;
  const cStart = t + rand(0.015, 0.04);
  cg.gain.setValueAtTime(0.0001, cStart);
  cg.gain.exponentialRampToValueAtTime(rand(0.08, 0.14) * i, cStart + 0.02);
  cg.gain.exponentialRampToValueAtTime(0.0001, cStart + rand(0.28, 0.45));
  chime.connect(cg);
  cg.connect(master);
  chime.start(cStart);
  chime.stop(cStart + 0.5);
}

/** Switch click */
export function playClick(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, 0.05, "white");
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 3000 * p;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.16, 0.26), t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  src.start(t);
  src.stop(t + 0.06);
}

/** Soft sand rake scratch */
export function playSandRake(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.1);
  const dur = rand(0.12, 0.22);
  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, dur, "brown");
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(420 * p, t);
  filter.Q.value = rand(0.5, 1);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.09, 0.15), t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  src.start(t);
  src.stop(t + dur + 0.02);
}

/** Metallic foil scrape (scratch card) */
export function playFoilScratch(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.1);
  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, 0.09, "white");
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.setValueAtTime(1850 * p, t);
  band.Q.value = rand(1.1, 1.8);
  const high = ctx.createBiquadFilter();
  high.type = "highpass";
  high.frequency.value = 900 * p;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.12, 0.2), t + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
  src.connect(band);
  band.connect(high);
  high.connect(gain);
  gain.connect(destination);
  src.start(t);
  src.stop(t + 0.1);
}

/** Stone set down */
export function playStone(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.1);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = rand(400, 560) * p;
  osc.type = "triangle";
  osc.frequency.setValueAtTime(180 * p, t);
  osc.frequency.exponentialRampToValueAtTime(70 * p, t + 0.14);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.22, 0.32), t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  osc.start(t);
  osc.stop(t + 0.18);
}

/** Paper marker / scribble scrape (distinct from sand rake) */
export function playScribble(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.14);
  const dur = rand(0.05, 0.12);
  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, dur, "white");
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.setValueAtTime(rand(900, 1600) * p, t);
  band.Q.value = rand(2, 4);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.1, 0.18), t + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(band);
  band.connect(gain);
  gain.connect(destination);
  src.start(t);
  src.stop(t + dur + 0.02);
}

/** Soft flame crackle (burn) */
export function playBurn(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const dur = rand(0.28, 0.48);
  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, dur, "pink");
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(rand(500, 900) * p, t);
  filter.frequency.exponentialRampToValueAtTime(rand(200, 400) * p, t + dur * 0.9);
  filter.Q.value = rand(0.8, 1.6);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.18, 0.28), t + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  src.start(t);
  src.stop(t + dur + 0.02);

  // Tiny ember pops
  const pops = 1 + ((Math.random() * 3) | 0);
  for (let i = 0; i < pops; i++) {
    const delay = rand(0.04, dur * 0.7);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = rand(600, 1400) * p;
    g.gain.setValueAtTime(0.0001, t + delay);
    g.gain.exponentialRampToValueAtTime(rand(0.04, 0.09), t + delay + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.04);
    osc.connect(g);
    g.connect(destination);
    osc.start(t + delay);
    osc.stop(t + delay + 0.05);
  }
}

/** Low suck / void swallow — keeps some mid growl so speakers hear it */
export function playVoid(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const osc = ctx.createOscillator();
  const noise = ctx.createBufferSource();
  noise.buffer = makeNoiseBuffer(ctx, 0.48, "brown");
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(rand(600, 1000) * p, t);
  filter.frequency.exponentialRampToValueAtTime(rand(120, 200) * p, t + 0.42);
  const gain = ctx.createGain();
  const nGain = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(rand(140, 200) * p, t);
  osc.frequency.exponentialRampToValueAtTime(rand(55, 80) * p, t + 0.4);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.22, 0.34), t + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
  nGain.gain.setValueAtTime(0.0001, t);
  nGain.gain.exponentialRampToValueAtTime(rand(0.16, 0.26), t + 0.04);
  nGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
  osc.connect(gain);
  gain.connect(master);
  noise.connect(filter);
  filter.connect(nGain);
  nGain.connect(master);
  osc.start(t);
  osc.stop(t + 0.48);
  noise.start(t);
  noise.stop(t + 0.48);
}

/** Soft paper plane flutter */
export function playPlane(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, 0.5, "pink");
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(rand(700, 1100) * p, t);
  filter.frequency.exponentialRampToValueAtTime(rand(280, 450) * p, t + 0.45);
  filter.Q.value = rand(1.2, 2.2);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.14, 0.22), t + 0.04);
  gain.gain.setValueAtTime(rand(0.1, 0.16), t + 0.18);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  src.start(t);
  src.stop(t + 0.52);
}

/** Bean / pebble drop clack */
export function playBean(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.15);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = rand(900, 1600) * p;
  filter.Q.value = rand(3, 6);
  osc.type = "triangle";
  osc.frequency.setValueAtTime(rand(700, 1200) * p, t);
  osc.frequency.exponentialRampToValueAtTime(rand(200, 400) * p, t + 0.06);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.2, 0.32), t + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  osc.start(t);
  osc.stop(t + 0.1);
}

/** Soft snow pack / puff — soft crunch + airy hush */
export function playSnow(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, 0.18, Math.random() > 0.5 ? "white" : "pink");
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(rand(1500, 2400) * p, t);
  filter.frequency.exponentialRampToValueAtTime(rand(320, 520) * p, t + 0.14);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.18, 0.28), t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start(t);
  src.stop(t + 0.18);

  // Tiny ice-crystal tinkle (random chance / pitch)
  if (Math.random() > 0.35) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(rand(2400, 4200) * p, t + 0.02);
    osc.frequency.exponentialRampToValueAtTime(rand(900, 1600) * p, t + 0.1);
    g.gain.setValueAtTime(0.0001, t + 0.02);
    g.gain.exponentialRampToValueAtTime(rand(0.04, 0.08), t + 0.028);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    osc.connect(g);
    g.connect(master);
    osc.start(t + 0.02);
    osc.stop(t + 0.14);
  }
}

/** Balloon release — rubber stretch + air whoosh */
export function playBalloon(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const osc = ctx.createOscillator();
  const og = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(rand(220, 340) * p, t);
  osc.frequency.exponentialRampToValueAtTime(rand(90, 140) * p, t + 0.22);
  og.gain.setValueAtTime(0.0001, t);
  og.gain.exponentialRampToValueAtTime(rand(0.14, 0.22), t + 0.02);
  og.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
  osc.connect(og);
  og.connect(master);
  osc.start(t);
  osc.stop(t + 0.28);

  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, 0.4, "pink");
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(rand(700, 1100) * p, t);
  filter.frequency.exponentialRampToValueAtTime(rand(180, 320) * p, t + 0.35);
  filter.Q.value = rand(0.7, 1.3);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(rand(0.2, 0.32), t + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start(t);
  src.stop(t + 0.42);
}

/** Spinner whirl — rising/falling pitched air + soft tick */
export function playSpin(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.1);
  const dur = rand(0.22, 0.38);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const osc = ctx.createOscillator();
  const og = ctx.createGain();
  osc.type = "sawtooth";
  const f0 = rand(180, 320) * p;
  osc.frequency.setValueAtTime(f0, t);
  osc.frequency.exponentialRampToValueAtTime(f0 * rand(1.4, 2.1), t + dur * 0.55);
  osc.frequency.exponentialRampToValueAtTime(f0 * rand(0.7, 1.05), t + dur);
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = rand(900, 1600) * p;
  og.gain.setValueAtTime(0.0001, t);
  og.gain.exponentialRampToValueAtTime(rand(0.08, 0.14), t + 0.03);
  og.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(lp);
  lp.connect(og);
  og.connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.02);

  const src = ctx.createBufferSource();
  src.buffer = makeNoiseBuffer(ctx, dur, "pink");
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(rand(500, 900) * p, t);
  bp.frequency.exponentialRampToValueAtTime(rand(300, 600) * p, t + dur);
  bp.Q.value = rand(1, 2);
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, t);
  ng.gain.exponentialRampToValueAtTime(rand(0.1, 0.16), t + 0.02);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bp);
  bp.connect(ng);
  ng.connect(master);
  src.start(t);
  src.stop(t + dur + 0.02);
}

/** Tile clear — stone / crystal clack (distinct from bubble pop) */
export function playTile(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.14);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const osc = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const g = ctx.createGain();
  const f0 = rand(520, 880) * p;
  osc.type = Math.random() > 0.45 ? "triangle" : "sine";
  osc2.type = "sine";
  osc.frequency.setValueAtTime(f0, t);
  osc.frequency.exponentialRampToValueAtTime(f0 * rand(0.55, 0.75), t + 0.1);
  osc2.frequency.setValueAtTime(f0 * rand(1.4, 1.9), t);
  osc2.frequency.exponentialRampToValueAtTime(f0 * 0.9, t + 0.08);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(rand(0.22, 0.34), t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + rand(0.1, 0.16));
  osc.connect(g);
  osc2.connect(g);
  g.connect(master);
  osc.start(t);
  osc2.start(t);
  osc.stop(t + 0.18);
  osc2.stop(t + 0.14);

  const n = ctx.createBufferSource();
  n.buffer = makeNoiseBuffer(ctx, 0.05, "white");
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = rand(1800, 3200) * p;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, t);
  ng.gain.exponentialRampToValueAtTime(rand(0.1, 0.18), t + 0.002);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
  n.connect(hp);
  hp.connect(ng);
  ng.connect(master);
  n.start(t);
  n.stop(t + 0.05);
}

/** Peel film — sticky tear / plastic lift */
export function playPeel(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const n = ctx.createBufferSource();
  n.buffer = makeNoiseBuffer(ctx, 0.22, "pink");
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(rand(900, 1600) * p, t);
  bp.frequency.exponentialRampToValueAtTime(rand(2200, 3800) * p, t + 0.12);
  bp.Q.value = rand(1.2, 2.4);
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, t);
  ng.gain.exponentialRampToValueAtTime(rand(0.18, 0.28), t + 0.01);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + rand(0.12, 0.2));
  n.connect(bp);
  bp.connect(ng);
  ng.connect(master);
  n.start(t);
  n.stop(t + 0.22);

  if (Math.random() > 0.4) {
    const click = ctx.createOscillator();
    const cg = ctx.createGain();
    click.type = "triangle";
    click.frequency.setValueAtTime(rand(1400, 2200) * p, t);
    click.frequency.exponentialRampToValueAtTime(rand(400, 700), t + 0.04);
    cg.gain.setValueAtTime(0.0001, t);
    cg.gain.exponentialRampToValueAtTime(rand(0.08, 0.14), t + 0.002);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    click.connect(cg);
    cg.connect(master);
    click.start(t);
    click.stop(t + 0.06);
  }
}

/** Ice crack / shatter — glassy cold */
export function playIce(ctx, destination, pitch = 1, shatter = false) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.15);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const bursts = shatter ? 3 + ((Math.random() * 2) | 0) : 1;
  for (let i = 0; i < bursts; i++) {
    const delay = i * rand(0.018, 0.04);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = Math.random() > 0.5 ? "sine" : "triangle";
    const f0 = rand(1800, 4200) * p * (shatter ? 0.85 : 1);
    osc.frequency.setValueAtTime(f0, t + delay);
    osc.frequency.exponentialRampToValueAtTime(f0 * rand(0.35, 0.55), t + delay + 0.08);
    g.gain.setValueAtTime(0.0001, t + delay);
    g.gain.exponentialRampToValueAtTime(rand(0.16, 0.28) * (shatter ? 1.1 : 0.85), t + delay + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + delay + rand(0.08, 0.14));
    osc.connect(g);
    g.connect(master);
    osc.start(t + delay);
    osc.stop(t + delay + 0.16);
  }

  const n = ctx.createBufferSource();
  n.buffer = makeNoiseBuffer(ctx, shatter ? 0.12 : 0.06, "white");
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = rand(2400, 4500) * p;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, t);
  ng.gain.exponentialRampToValueAtTime(rand(0.12, shatter ? 0.22 : 0.16), t + 0.002);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + (shatter ? 0.1 : 0.05));
  n.connect(hp);
  hp.connect(ng);
  ng.connect(master);
  n.start(t);
  n.stop(t + 0.14);
}

/** Domino clack */
export function playDomino(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.18);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "triangle";
  const f0 = rand(180, 320) * p;
  osc.frequency.setValueAtTime(f0, t);
  osc.frequency.exponentialRampToValueAtTime(f0 * 0.55, t + 0.06);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(rand(0.28, 0.4), t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
  osc.connect(g);
  g.connect(master);
  osc.start(t);
  osc.stop(t + 0.1);

  const n = ctx.createBufferSource();
  n.buffer = makeNoiseBuffer(ctx, 0.04, "brown");
  const bp = ctx.createBiquadFilter();
  bp.type = "lowpass";
  bp.frequency.value = rand(800, 1400) * p;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, t);
  ng.gain.exponentialRampToValueAtTime(rand(0.14, 0.22), t + 0.001);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
  n.connect(bp);
  bp.connect(ng);
  ng.connect(master);
  n.start(t);
  n.stop(t + 0.04);
}

/** Soft seed whoosh / puff */
export function playSeed(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.12);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const n = ctx.createBufferSource();
  n.buffer = makeNoiseBuffer(ctx, 0.35, "pink");
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(rand(400, 700) * p, t);
  bp.frequency.exponentialRampToValueAtTime(rand(900, 1600) * p, t + 0.2);
  bp.Q.value = 0.7;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, t);
  ng.gain.exponentialRampToValueAtTime(rand(0.12, 0.2), t + 0.04);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
  n.connect(bp);
  bp.connect(ng);
  ng.connect(master);
  n.start(t);
  n.stop(t + 0.35);
}

/** Mosquito buzz then slap */
export function playBuzz(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.1);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(rand(480, 620) * p, t);
  osc.frequency.linearRampToValueAtTime(rand(520, 700) * p, t + 0.12);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(rand(0.04, 0.07), t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = rand(900, 1400);
  bp.Q.value = 8;
  osc.connect(bp);
  bp.connect(g);
  g.connect(master);
  osc.start(t);
  osc.stop(t + 0.15);
}

export function playSlap(ctx, destination, pitch = 1) {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.15);
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(destination);

  const n = ctx.createBufferSource();
  n.buffer = makeNoiseBuffer(ctx, 0.08, "white");
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = rand(600, 1200) * p;
  bp.Q.value = 1.4;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, t);
  ng.gain.exponentialRampToValueAtTime(rand(0.28, 0.4), t + 0.002);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
  n.connect(bp);
  bp.connect(ng);
  ng.connect(master);
  n.start(t);
  n.stop(t + 0.08);

  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(rand(140, 220) * p, t);
  osc.frequency.exponentialRampToValueAtTime(60, t + 0.06);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(rand(0.18, 0.28), t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
  osc.connect(g);
  g.connect(master);
  osc.start(t);
  osc.stop(t + 0.09);
}

/** Mechanical key click — random switch flavor */
/** Mechanical key: switchType = auto | blue | brown | red | silent */
export function playKey(ctx, destination, pitch = 1, switchType = "auto") {
  const t = ctx.currentTime;
  const p = vary(pitch, 0.16);
  const master = ctx.createGain();
  master.gain.value = switchType === "silent" ? 0.55 : 1;
  master.connect(destination);

  let flavor = Math.random();
  if (switchType === "blue") flavor = 0.12;
  else if (switchType === "brown") flavor = 0.5;
  else if (switchType === "red") flavor = 0.82;
  else if (switchType === "silent") flavor = 0.92;

  if (flavor < 0.34) {
    // blue / clicky
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(rand(1800, 2800) * p, t);
    osc.frequency.exponentialRampToValueAtTime(rand(400, 700), t + 0.03);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(rand(0.14, 0.24), t + 0.001);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 0.05);
    const clack = ctx.createOscillator();
    const cg = ctx.createGain();
    clack.type = "triangle";
    clack.frequency.value = rand(900, 1400) * p;
    cg.gain.setValueAtTime(0.0001, t + 0.012);
    cg.gain.exponentialRampToValueAtTime(rand(0.06, 0.1), t + 0.014);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    clack.connect(cg);
    cg.connect(master);
    clack.start(t + 0.012);
    clack.stop(t + 0.055);
  } else if (flavor < 0.67) {
    // brown / tactile
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(rand(220, 380) * p, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + 0.05);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(rand(0.2, 0.3), t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 0.08);
    const bump = ctx.createOscillator();
    const bg = ctx.createGain();
    bump.type = "sine";
    bump.frequency.setValueAtTime(rand(160, 240) * p, t);
    bump.frequency.exponentialRampToValueAtTime(60, t + 0.04);
    bg.gain.setValueAtTime(0.0001, t);
    bg.gain.exponentialRampToValueAtTime(rand(0.08, 0.14), t + 0.003);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    bump.connect(bg);
    bg.connect(master);
    bump.start(t);
    bump.stop(t + 0.06);
  } else {
    // red / silent linear
    const n = ctx.createBufferSource();
    n.buffer = makeNoiseBuffer(ctx, switchType === "silent" ? 0.028 : 0.04, "pink");
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = rand(switchType === "silent" ? 600 : 900, switchType === "silent" ? 1100 : 1600) * p;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(rand(0.1, switchType === "silent" ? 0.14 : 0.22), t + 0.001);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + (switchType === "silent" ? 0.028 : 0.035));
    n.connect(lp);
    lp.connect(ng);
    ng.connect(master);
    n.start(t);
    n.stop(t + 0.045);
  }

  if (switchType !== "silent") {
    const tick = ctx.createOscillator();
    const tg = ctx.createGain();
    tick.type = "sine";
    tick.frequency.value = rand(2400, 4200) * p;
    tg.gain.setValueAtTime(0.0001, t);
    tg.gain.exponentialRampToValueAtTime(rand(0.04, 0.08), t + 0.001);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
    tick.connect(tg);
    tg.connect(master);
    tick.start(t);
    tick.stop(t + 0.025);
  }
}
