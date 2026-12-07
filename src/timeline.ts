import { Easing, interpolate } from "remotion";

export const FPS = 30;
export const DURATION_S = 38.2;
export const DURATION_FRAMES = Math.round(DURATION_S * FPS);

/** Subtitles, timed against the reference clip (seconds). */
export const CAPTIONS: { from: number; to: number; text: string }[] = [
  { from: 0, to: 4.0, text: "我通常不会给Omni模型直接写提示词" },
  { from: 4.0, to: 6.4, text: "而是反复和 Gemini 对话" },
  { from: 6.4, to: 8.6, text: "产生一套视频生成提示词" },
  { from: 8.6, to: 12.0, text: "例如我会从不同的角度进行约束" },
  { from: 12.0, to: 14.6, text: "例如世界观和故事背景层面" },
  { from: 14.6, to: 16.8, text: "这条片子的时间跨度" },
  { from: 16.8, to: 19.8, text: "每个镜头都有哪些特殊的时代背景" },
  { from: 19.8, to: 22.3, text: "什么样的画面风格" },
  { from: 22.3, to: 24.6, text: "同时剪辑节奏和声音" },
  { from: 24.6, to: 26.6, text: "设计也会一同定义" },
  { from: 26.6, to: 28.7, text: "跨模态的约束往往能让AI" },
  { from: 28.7, to: 30.8, text: "产出不同于平均水平的内容" },
  { from: 30.8, to: 33.0, text: "在内容不再稀缺的今天" },
  { from: 33.0, to: 35.5, text: "足够多的约束意味着独特性" },
  { from: 35.5, to: 38.2, text: "也能让一条视频脱颖而出" },
];

/** The five constraint tags under the book. */
export const TAGS = [
  { label: "世界观·故事", icon: "globe", color: "#2f8a5a" },
  { label: "时间跨度", icon: "hourglass", color: "#ef9a2a" },
  { label: "时代背景", icon: "calendar", color: "#e2462a" },
  { label: "画面风格", icon: "brush", color: "#3466a8" },
  { label: "节奏·声音", icon: "note", color: "#8a3a8f" },
] as const;

export const C = {
  paper: "#f1e6cc",
  paperDark: "#dccfb0",
  ink: "#1d1a16",
  teal: "#1f3a44",
  tealDeep: "#152a33",
  gold: "#e2b54a",
  red: "#e2462a",
  orange: "#ef9a2a",
  green: "#2f8a5a",
  blue: "#3466a8",
  purple: "#8a3a8f",
  wood: "#5a3720",
};

export const SERIF =
  '"Noto Serif SC","Noto Serif CJK SC","Source Han Serif SC","Songti SC","STSong",serif';
export const HAND =
  '"Ma Shan Zheng","Kaiti SC","STKaiti","KaiTi","Noto Serif CJK SC",serif';

const easeIO = Easing.bezier(0.45, 0, 0.25, 1);
export const easeOut = Easing.bezier(0.22, 1, 0.36, 1);

/** Clamped, eased interpolation on time t (seconds). */
export const tw = (
  t: number,
  a: number,
  b: number,
  from = 0,
  to = 1,
  ease: (n: number) => number = easeIO,
) =>
  interpolate(t, [a, b], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

/** Piecewise keyframes: [[t, value], ...] with eased segments. */
export const keys = (t: number, k: [number, number][]) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 0; i < k.length - 1; i++) {
    const [t0, v0] = k[i];
    const [t1, v1] = k[i + 1];
    if (t <= t1) return tw(t, t0, t1, v0, v1);
  }
  return k[k.length - 1][1];
};

/** Little overshoot pop 0→1 starting at `start` (seconds). */
export const pop = (t: number, start: number, dur = 0.45) => {
  const p = Math.min(Math.max((t - start) / dur, 0), 1);
  if (p <= 0) return 0;
  const s = 1.70158 * 1.4;
  const q = p - 1;
  return 1 + (s + 1) * q * q * q + s * q * q;
};

/** Deterministic pseudo random. */
export const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
