"use client";
// Âm thanh nhỏ tự tạo bằng Web Audio (không cần file), mặc định bật
type Kind = "rustle" | "clack" | "shutter" | "thud";
let ctx: AudioContext | null = null;
let on: boolean | null = null;
const subs = new Set<() => void>();

const load = () => { try { return localStorage.getItem("sound") !== "0"; } catch { return true; } };
export const isOn = () => (on ??= load());
export const subscribeSound = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const setOn = (v: boolean) => { on = v; try { localStorage.setItem("sound", v ? "1" : "0"); } catch {} subs.forEach((f) => f()); };

const audio = () => {
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new C();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
};
const burst = (c: AudioContext, at: number, dur: number, type: BiquadFilterType, freq: number, vol: number) => {
  const buf = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * dur)), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(f).connect(g).connect(c.destination); src.start(at);
};
const tone = (c: AudioContext, at: number, type: OscillatorType, from: number, to: number, dur: number, vol: number) => {
  const o = c.createOscillator(); o.type = type;
  o.frequency.setValueAtTime(from, at); o.frequency.exponentialRampToValueAtTime(to, at + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(c.destination); o.start(at); o.stop(at + dur + 0.02);
};

export function play(kind: Kind) {
  if (!isOn()) return;
  try {
    const c = audio(), t = c.currentTime;
    if (kind === "rustle") burst(c, t, 0.18, "bandpass", 2800, 0.2);
    if (kind === "clack") { tone(c, t, "square", 240, 90, 0.07, 0.08); burst(c, t, 0.04, "highpass", 1800, 0.15); }
    if (kind === "shutter") { burst(c, t, 0.035, "highpass", 2200, 0.25); burst(c, t + 0.08, 0.05, "highpass", 1600, 0.22); }
    if (kind === "thud") { tone(c, t, "sine", 120, 45, 0.24, 0.35); burst(c, t, 0.05, "lowpass", 600, 0.2); }
  } catch {}
}
