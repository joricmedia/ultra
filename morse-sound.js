// ULTRA copy (1.28) of MORSE/PAGE/sound.js — the period Morse sounds; master copy lives in MORSE.
// MORSE — the 14 sounds, earliest to newest. Everything is made here in the page (no recordings):
// each sound is either CLICKS (a sounder's down-click and up-clack) or a TONE that a gate opens and shuts,
// and some have a BED (static, clockwork) that wakes while Morse is playing.
"use strict";
const SND = (() => {
  let ctx = null, master, cur = null, vol = 0.8, pitch = 600;
  const live = [];          // scheduled click sources, so STOP can cancel them
  const cache = {};

  const SOUNDS = [
    { id: "spark", year: "1905", name: "SPARK GAP", say: "Early wireless: a raw electric spark jumps a gap, a harsh crackling rasp.", demo: "CQ CQ CQ", kind: "tone" },
    { id: "titanic", year: "1912", name: "TITANIC WIRELESS", say: "Titanic's rotary spark gave a high musical whine through crackling headphones.", demo: "CQD SOS DE MGY", kind: "tone" },
    { id: "buzzer", year: "1917", name: "TRENCH BUZZER", say: "Field telegraph buzzers in the trenches of the First World War, rattling and raw.", demo: "SEND MORE SHELLS", kind: "tone" },
    { id: "ship", year: "1920s", name: "SHIP AT SEA", say: "A ship's radio room on the old distress wavelength: a reedy, humming tone over the hiss of the ocean.", demo: "ICE AHEAD ALL SHIPS", kind: "tone" },
    { id: "uboat", year: "1941", name: "U-BOAT RADIO ROOM", say: "A dark, low tone in a steel hull, the diesels thrumming underneath.", demo: "WOLFPACK GATHER", kind: "tone" },
    { id: "ystation", year: "1942", name: "Y-STATION HEADPHONES", say: "The listening stations that fed Bletchley: a thin, narrow tone in headphones over hiss and static crashes.", demo: "Y STATION LISTENING", kind: "tone" },
    { id: "war", year: "1943", name: "WARTIME SHORTWAVE", say: "A valve receiver at night: the signal drifts and fades under static crashes.", demo: "V V V VICTORY", kind: "tone" },
    { id: "suitcase", year: "1943", name: "AGENT'S SUITCASE SET", say: "A secret agent's hidden radio: a weak, chirping signal, fading in and out through crackle and hum.", demo: "AGENT SAFE", kind: "tone" },
    { id: "fieldset", year: "1944", name: "FIELD WIRELESS SET", say: "A tank or field set: a rough tone with engine buzz and the rumble of the vehicle.", demo: "TANKS ADVANCE", kind: "tone" },
    { id: "navy", year: "1950s", name: "NAVY RADIO ROOM", say: "A crisp tone from a loudspeaker in a steel radio room, with its echo off the bulkheads.", demo: "ALL SHIPS STAND BY", kind: "tone" },
    { id: "beacon", year: "1960s", name: "AIRCRAFT BEACON", say: "The high tone a pilot hears from a radio beacon on the ground, faint and fading over the air.", demo: "BEACON BEACON", kind: "tone" },
    { id: "ham", year: "1970s", name: "HAM RADIO RIG", say: "A warm valve-era ham transmitter with a little chirp, heard over a quiet band hiss.", demo: "CQ CQ CQ DX", kind: "tone" },
    { id: "osc", year: "1980s", name: "PRACTICE OSCILLATOR", say: "The little code practice box from the electronics shop: a buzzy beep from a tiny speaker.", demo: "73 GOOD LUCK", kind: "tone" },
    { id: "pure", year: "TODAY", name: "PURE TONE", say: "A clean, smooth tone. The easiest to learn by, and the default.", demo: "LEARN MORSE", kind: "tone" },
  ];

  function C() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: "interactive" });
      master = ctx.createGain(); master.gain.value = vol; master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  const SR = () => ctx.sampleRate;
  const rnd = (a, b) => a + Math.random() * (b - a);

  // ---------- buffers made sample by sample ----------
  function buf(seconds, fill) {
    const n = Math.round(SR() * seconds), b = ctx.createBuffer(1, n, SR()), d = b.getChannelData(0);
    fill(d, SR()); return b;
  }
  // a hit: a noise crack plus ringing partials [freq, decay seconds, amp]
  function hit(parts, crack, crackDecay, len) {
    return buf(len, (d, sr) => {
      for (let i = 0; i < d.length; i++) {
        const t = i / sr; let v = (Math.random() * 2 - 1) * crack * Math.exp(-t / crackDecay);
        for (const [f, dec, a] of parts) v += a * Math.sin(2 * Math.PI * f * t) * Math.exp(-t / dec);
        d[i] = v * Math.min(1, i / 8);
      }
    });
  }
  function noiseLoop(seconds) { return buf(seconds, d => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }); }
  // random pops for static crashes / crystal-detector crackle
  function crackleLoop(seconds, perSec, size) {
    return buf(seconds, (d, sr) => {
      const n = Math.round(perSec * seconds);
      for (let k = 0; k < n; k++) {
        const at = Math.floor(Math.random() * d.length), a = size * rnd(0.2, 1) * (Math.random() < 0.5 ? -1 : 1), dec = rnd(0.0003, 0.004) * sr;
        for (let i = 0; i < dec * 5 && at + i < d.length; i++) d[at + i] += a * (Math.random() * 2 - 1) * Math.exp(-i / dec);
      }
    });
  }
  // a sum of harmonics at an exact whole number of Hz, so a 1 s loop has no seam
  function harmLoop(f, amps) {
    return buf(1, (d, sr) => { for (let i = 0; i < d.length; i++) { const t = i / sr; let v = 0; amps.forEach((a, k) => v += a * Math.sin(2 * Math.PI * f * (k + 1) * t)); d[i] = v; } });
  }
  // spark trains: each spark is a crack and a damped ring
  function sparkLoop(regular, rate, ringF, ringDec, noisy) {
    return buf(1, (d, sr) => {
      let t = 0;
      while (t < 1) {
        const at = Math.floor(t * sr), amp = regular ? rnd(0.75, 1) : rnd(0.3, 1);
        for (let i = 0; i < sr * ringDec * 6 && at + i < d.length; i++) {
          const s = i / sr, e = Math.exp(-s / ringDec);
          d[at + i] += amp * (Math.sin(2 * Math.PI * ringF * s) * e + noisy * (Math.random() * 2 - 1) * Math.exp(-s / (ringDec * 0.4)));
        }
        t += regular ? 1 / rate : rnd(0.5, 2.2) / rate;
      }
      let m = 0; for (let i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i])); for (let i = 0; i < d.length; i++) d[i] /= m;
    });
  }
  // a buzzer: a lopsided pulse every cycle, its size and length wobbling as the reed rattles
  function buzzLoop(f) {
    return buf(1, (d, sr) => {
      let t = 0;
      while (t < 1) {
        const per = (1 / f) * rnd(0.96, 1.04), at = Math.floor(t * sr), n = Math.floor(per * sr), a = rnd(0.7, 1);
        for (let i = 0; i < n && at + i < d.length; i++) { const p = i / n; d[at + i] = a * (p < 0.18 ? 1 - p * 3 : -0.35 * Math.exp(-(p - 0.18) * 4)) + 0.08 * (Math.random() * 2 - 1); }
        t += per;
      }
    });
  }

  // ---------- one voice per sound ----------
  function filt(type, f, q) { const x = ctx.createBiquadFilter(); x.type = type; x.frequency.value = f; if (q) x.Q.value = q; return x; }
  function loopSrc(b, rate) { const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; if (rate) s.playbackRate.value = rate; s.start(); return s; }
  function chain(...n) { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); return n[n.length - 1]; }

  function build(id) {
    const out = ctx.createGain(); out.gain.value = 0; out.connect(master);   // fades in when chosen
    const v = { id, out, gate: null, bed: null, rateParam: null, follows: false, attack: 0.004, release: 0.006, chirp: 0, down: null, up: null, held: null };
    const bedGain = () => { const g = ctx.createGain(); g.gain.value = 0; g.connect(out); v.bed = g; return g; };
    const gate = (dest) => { const g = ctx.createGain(); g.gain.value = 0; g.connect(dest || out); v.gate = g; return g; };

    if (id === "spark") {
      const g = gate(); chain(loopSrc(sparkLoop(false, 420, 1400, 0.0004, 1.1)), filt("highpass", 300), g); v.attack = 0.002; v.release = 0.003;
      const bg = bedGain(); const cg = ctx.createGain(); cg.gain.value = 0.25; chain(loopSrc(crackleLoop(3, 9, 0.6)), filt("lowpass", 3500), cg, bg);
      v.gainScale = 0.55;
    } else if (id === "titanic") {
      const g = gate(); chain(loopSrc(sparkLoop(true, 600, 1750, 0.00055, 0.35)), filt("bandpass", 1500, 0.9), filt("lowpass", 3200), g); v.attack = 0.003; v.release = 0.005;
      const bg = bedGain();
      const hg = ctx.createGain(); hg.gain.value = 0.05; chain(loopSrc(noiseLoop(2.1)), filt("bandpass", 2200, 0.8), hg, bg);            // headphone hiss
      const cg = ctx.createGain(); cg.gain.value = 0.35; chain(loopSrc(crackleLoop(4, 14, 0.5)), filt("bandpass", 1800, 0.7), cg, bg);   // atmospherics
      v.gainScale = 0.8;
    } else if (id === "buzzer") {
      const g = gate(); chain(loopSrc(buzzLoop(330)), filt("highpass", 200), filt("lowpass", 4200), g); v.attack = 0.002; v.release = 0.004;
      v.down = hit([[2600, 0.004, 0.2]], 0.25, 0.0015, 0.03); v.up = v.down;   // the key's own click
      v.gainScale = 0.45;
    } else if (id === "ship") {
      // tone chopped by mains hum, the old "interrupted" wave
      const g = gate(); chain(loopSrc(buf(1, (d, sr) => { for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] = (0.55 + 0.45 * Math.sin(2 * Math.PI * 120 * t)) * (Math.sin(2 * Math.PI * 760 * t) + 0.3 * Math.sin(2 * Math.PI * 1520 * t) + 0.12 * Math.sin(2 * Math.PI * 2280 * t)); } })), filt("bandpass", 900, 0.7), g);
      v.attack = 0.004; v.release = 0.006; v.gainScale = 0.7;
      const bg = bedGain();
      const sg = ctx.createGain(); sg.gain.value = 0.07; chain(loopSrc(noiseLoop(2.7)), filt("lowpass", 900), sg, bg);
      const cg = ctx.createGain(); cg.gain.value = 0.25; chain(loopSrc(crackleLoop(4, 6, 0.6)), filt("lowpass", 2200), cg, bg);
    } else if (id === "navy") {
      // loudspeaker tone plus a short steel-room echo
      const room = ctx.createGain(); room.connect(out);
      const dl = ctx.createDelay(0.1); dl.delayTime.value = 0.019; const fb = ctx.createGain(); fb.gain.value = 0.32; const lp = filt("lowpass", 2600);
      room.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(out);
      const g = gate(room); const s = loopSrc(harmLoop(600, [1, 0.16, 0.08])); chain(s, filt("bandpass", 800, 0.6), g);
      v.rateParam = s.playbackRate; v.follows = true; v.attack = 0.004; v.release = 0.006; v.gainScale = 0.8;
      const bg = bedGain(); const sg = ctx.createGain(); sg.gain.value = 0.02; chain(loopSrc(noiseLoop(2.1)), filt("bandpass", 1500, 0.6), sg, bg);
      const hum = ctx.createOscillator(); hum.frequency.value = 60; const hu = ctx.createGain(); hu.gain.value = 0.01; hum.connect(hu).connect(bg); hum.start();
    } else if (id === "beacon") {
      const fade = ctx.createGain(); fade.gain.value = 0.8; fade.connect(out);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.23; const lg = ctx.createGain(); lg.gain.value = 0.18; lfo.connect(lg).connect(fade.gain); lfo.start();
      const g = gate(fade); chain(loopSrc(harmLoop(1020, [1, 0.04])), filt("lowpass", 3000), g);
      v.attack = 0.008; v.release = 0.01; v.gainScale = 0.55;
      const bg = bedGain(); const sg = ctx.createGain(); sg.gain.value = 0.09; chain(loopSrc(noiseLoop(2.3)), filt("bandpass", 1800, 0.5), sg, bg);
    } else if (id === "war") {
      const qsb = ctx.createGain(); qsb.gain.value = 0.7; qsb.connect(out);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.11; const lg = ctx.createGain(); lg.gain.value = 0.3; lfo.connect(lg).connect(qsb.gain); lfo.start();
      const g = gate(qsb); const s = loopSrc(harmLoop(600, [1, 0.12, 0.05])); chain(s, filt("bandpass", 650, 0.6), g);
      const drift = ctx.createOscillator(); drift.frequency.value = 0.07; const dg = ctx.createGain(); dg.gain.value = 0.006; drift.connect(dg).connect(s.playbackRate); drift.start();
      v.rateParam = s.playbackRate; v.follows = true; v.attack = 0.005; v.release = 0.007;
      const bg = bedGain();
      const sg = ctx.createGain(); sg.gain.value = 0.09; chain(loopSrc(noiseLoop(2.3)), filt("bandpass", 1100, 0.5), sg, bg);
      const cg = ctx.createGain(); cg.gain.value = 0.45; chain(loopSrc(crackleLoop(5, 5, 0.9)), filt("lowpass", 2500), cg, bg);
      const hum = ctx.createOscillator(); hum.frequency.value = 50; const hu = ctx.createGain(); hu.gain.value = 0.012; hum.connect(hu).connect(bg); hum.start();
    } else if (id === "uboat") {
      // 1.1 (from ULTRA): low tone, a short dark steel-room echo, diesel thrum under it
      const room = ctx.createGain(); room.connect(out);
      const dl = ctx.createDelay(0.1); dl.delayTime.value = 0.027; const fb = ctx.createGain(); fb.gain.value = 0.38; const lp = filt("lowpass", 1500);
      room.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(out);
      const g = gate(room); const s = loopSrc(harmLoop(500, [1, 0.2, 0.1])); chain(s, filt("bandpass", 560, 0.8), g);
      v.rateParam = s.playbackRate; v.follows = true; v.attack = 0.005; v.release = 0.008; v.gainScale = 0.8;
      const bg = bedGain();
      const d1 = ctx.createOscillator(); d1.frequency.value = 23; d1.type = "sawtooth"; const dg = ctx.createGain(); dg.gain.value = 0.05; chain(d1, filt("lowpass", 140), dg, bg); d1.start();
      const sg = ctx.createGain(); sg.gain.value = 0.03; chain(loopSrc(noiseLoop(2.3)), filt("lowpass", 700), sg, bg);
    } else if (id === "ystation") {
      // 1.1 (from ULTRA): a communications receiver in headphones — a narrow, thin tone, hiss in the headphone band, static crashes
      const g = gate(); const s = loopSrc(harmLoop(600, [1, 0.05])); chain(s, filt("bandpass", 820, 3.5), filt("highpass", 300), g);
      v.rateParam = s.playbackRate; v.follows = true; v.attack = 0.004; v.release = 0.006; v.gainScale = 0.9;
      const bg = bedGain();
      const hg = ctx.createGain(); hg.gain.value = 0.11; chain(loopSrc(noiseLoop(2.1)), filt("bandpass", 900, 1.4), hg, bg);
      const cg = ctx.createGain(); cg.gain.value = 0.5; chain(loopSrc(crackleLoop(5, 4, 0.9)), filt("bandpass", 1000, 0.8), cg, bg);
    } else if (id === "suitcase") {
      // 1.1 (from ULTRA): weak, chirping, fading signal through crackle and mains hum
      const qsb = ctx.createGain(); qsb.gain.value = 0.6; qsb.connect(out);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.19; const lg = ctx.createGain(); lg.gain.value = 0.35; lfo.connect(lg).connect(qsb.gain); lfo.start();
      const g = gate(qsb); const s = loopSrc(harmLoop(600, [1, 0.1, 0.06])); chain(s, filt("bandpass", 700, 0.9), g);
      v.rateParam = s.playbackRate; v.follows = true; v.chirp = 0.03; v.attack = 0.006; v.release = 0.01; v.gainScale = 0.75;
      const bg = bedGain();
      const sg = ctx.createGain(); sg.gain.value = 0.1; chain(loopSrc(noiseLoop(2.3)), filt("bandpass", 1200, 0.6), sg, bg);
      const cg = ctx.createGain(); cg.gain.value = 0.55; chain(loopSrc(crackleLoop(5, 9, 0.8)), filt("lowpass", 2800), cg, bg);
      const hum = ctx.createOscillator(); hum.frequency.value = 50; const hu = ctx.createGain(); hu.gain.value = 0.02; hum.connect(hu).connect(bg); hum.start();
    } else if (id === "fieldset") {
      // 1.1 (from ULTRA): a rough tone with engine ignition buzz and vehicle rumble
      const g = gate(); const s = loopSrc(harmLoop(600, [1, 0.3, 0.15, 0.08])); chain(s, filt("bandpass", 750, 0.7), g);
      v.rateParam = s.playbackRate; v.follows = true; v.attack = 0.004; v.release = 0.006; v.gainScale = 0.7;
      const bg = bedGain();
      const bz = ctx.createGain(); bz.gain.value = 0.06; chain(loopSrc(sparkLoop(false, 90, 2400, 0.0003, 0.8)), filt("bandpass", 2000, 0.8), bz, bg);
      const rb = ctx.createOscillator(); rb.frequency.value = 31; rb.type = "triangle"; const rg = ctx.createGain(); rg.gain.value = 0.07; chain(rb, filt("lowpass", 120), rg, bg); rb.start();
      const sg = ctx.createGain(); sg.gain.value = 0.05; chain(loopSrc(noiseLoop(2.2)), filt("bandpass", 1000, 0.6), sg, bg);
    } else if (id === "ham") {
      const g = gate(); const s = loopSrc(harmLoop(600, [1, 0.06, 0.02])); chain(s, filt("lowpass", 2400), g);
      v.rateParam = s.playbackRate; v.follows = true; v.chirp = 0.012; v.attack = 0.006; v.release = 0.008;
      const bg = bedGain(); const sg = ctx.createGain(); sg.gain.value = 0.035; chain(loopSrc(noiseLoop(2.2)), filt("bandpass", 1300, 0.6), sg, bg);
    } else if (id === "osc") {
      const g = gate(); const s = loopSrc(harmLoop(600, [0.5, 0, 0.33, 0, 0.2, 0, 0.14, 0, 0.11])); chain(s, filt("highpass", 450), filt("peaking", 2500, 1), g);
      v.rateParam = s.playbackRate; v.follows = true; v.attack = 0.0015; v.release = 0.002; v.gainScale = 0.5;
    } else {
      const g = gate(); const o = ctx.createOscillator(); o.frequency.value = 600; o.start(); o.connect(g);
      v.rateParam = o.frequency; v.follows = true; v.isOsc = true; v.attack = 0.005; v.release = 0.006; v.gainScale = 0.7;
    }
    v.gainScale = v.gainScale || 1;
    return v;
  }

  function voice(id) { C(); return cache[id] || (cache[id] = build(id)); }
  function applyPitch(v) {
    if (!v.follows || !v.rateParam) return;
    v.rateParam.setValueAtTime(v.isOsc ? pitch : pitch / 600, ctx.currentTime);
  }
  function choose(id) {
    C();
    const v = voice(id);
    if (cur && cur !== v) { cur.out.gain.setTargetAtTime(0, ctx.currentTime, 0.02); }
    cur = v; v.out.gain.setTargetAtTime(v.gainScale, ctx.currentTime, 0.01); applyPitch(v);
  }
  function play(b, t, g) { const s = ctx.createBufferSource(); s.buffer = b; const gg = ctx.createGain(); gg.gain.value = g || 1; s.connect(gg).connect(cur.out); s.start(t); live.push(s); s.onended = () => { const i = live.indexOf(s); if (i >= 0) live.splice(i, 1); }; }

  let bedTill = 0;
  function wake(until) {
    if (!cur || !cur.bed) return;
    const now = ctx.currentTime; bedTill = Math.max(bedTill, until || now + 1.5);
    cur.bed.gain.cancelScheduledValues(now);
    cur.bed.gain.setTargetAtTime(1, now, 0.08);
    cur.bed.gain.setTargetAtTime(0, bedTill + 0.6, 0.4);
  }

  return {
    SOUNDS,
    ctx: () => C(),
    now: () => C().currentTime,
    latency: () => { const c = C(); return (c.outputLatency || 0) + (c.baseLatency || 0); },   // how long a sound takes to reach the speaker (big on phones)
    set(id) { choose(id); },
    get id() { return cur && cur.id; },
    setPitch(p) { pitch = p; if (cur) applyPitch(cur); },
    setVolume(x) { vol = x; if (master) master.gain.value = x; },
    wake,
    down(t) {
      if (!cur) return; t = Math.max(t || 0, ctx.currentTime);
      if (cur.down) play(cur.down, t);
      if (cur.gate) {
        const g = cur.gate.gain, peak = cur.held != null ? cur.held : 1;
        g.setValueAtTime(g.value > 0.0001 && t <= ctx.currentTime + 0.001 ? g.value : 0, t); g.linearRampToValueAtTime(peak, t + cur.attack);
        if (cur.chirp && cur.rateParam) { const base = pitch / 600; cur.rateParam.setValueAtTime(base * (1 + cur.chirp), t); cur.rateParam.setTargetAtTime(base, t, 0.012); }
      }
    },
    up(t) {
      if (!cur) return; t = Math.max(t || 0, ctx.currentTime);
      if (cur.up) play(cur.up, t, 0.9);
      if (cur.gate) { const g = cur.gate.gain; g.setValueAtTime(cur.held != null ? cur.held : 1, t); g.linearRampToValueAtTime(0, t + cur.release); }
    },
    stop() {
      if (!ctx || !cur) return;
      const now = ctx.currentTime;
      live.splice(0).forEach(s => { try { s.stop(); } catch (e) {} });
      if (cur.gate) { cur.gate.gain.cancelScheduledValues(now); cur.gate.gain.setValueAtTime(0, now); }
      if (cur.bed) { cur.bed.gain.cancelScheduledValues(now); cur.bed.gain.setTargetAtTime(0, now, 0.15); }
      bedTill = 0;
    },
    mute(m) { if (ctx) m ? ctx.suspend() : ctx.resume(); },
  };
})();
