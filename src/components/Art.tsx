import React from "react";
import { C } from "../timeline";

/** Night seaside pop-up backdrop: moon, stars, mountains, colourful houses, lighthouse with sweeping beam. */
export const SeaScene: React.FC<{ t: number; w: number; h: number }> = ({ t, w, h }) => {
  const beam = Math.sin(t * 1.6) * 6;
  const houses = ["#e0a33c", "#d9584a", "#6a9fc9", "#e9d9b2", "#b45c8c", "#f0c060"];
  return (
    <svg width={w} height={h} viewBox="0 0 1000 360" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f3440" />
          <stop offset="0.65" stopColor="#2f6b6a" />
          <stop offset="1" stopColor="#c9a46a" />
        </linearGradient>
        <radialGradient id="moon" cx="0.45" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#fbf1d0" />
          <stop offset="1" stopColor="#e2cf98" />
        </radialGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff6c8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff6c8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1000" height="360" fill="url(#sky)" />
      {Array.from({ length: 26 }).map((_, i) => (
        <circle key={i} cx={(i * 137) % 1000} cy={(i * 53) % 150} r={i % 3 === 0 ? 2.4 : 1.4} fill="#f7ecc9" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />
      ))}
      <circle cx="270" cy="92" r="58" fill="url(#moon)" />
      <circle cx="252" cy="80" r="9" fill="#d7c38e" opacity="0.6" />
      <circle cx="292" cy="112" r="6" fill="#d7c38e" opacity="0.6" />
      <path d="M0 230 L120 170 L230 215 L360 160 L480 215 L620 175 L760 225 L1000 205 L1000 260 L0 260 Z" fill="#2c4d57" />
      <path d="M0 250 L150 215 L300 245 L470 210 L640 248 L1000 232 L1000 270 L0 270 Z" fill="#3a6470" />
      <rect y="262" width="1000" height="98" fill="#173847" />
      <path d="M255 262 L285 262 L300 360 L240 360 Z" fill="#e9d79c" opacity="0.35" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${40 + i * 44} ${200 - (i % 2) * 8})`}>
          <rect width="38" height="44" fill={houses[i]} />
          <path d="M-4 0 L19 -18 L42 0 Z" fill="#7a3b2c" />
          <rect x="13" y="16" width="11" height="12" fill="#fbe7a1" />
        </g>
      ))}
      {/* cliff + lighthouse */}
      <path d="M720 360 L760 230 L860 205 L1000 215 L1000 360 Z" fill="#1f3326" />
      <g transform="translate(850 92)">
        <rect x="0" y="20" width="34" height="98" fill="#f2ece0" />
        <rect x="0" y="40" width="34" height="14" fill={C.red} />
        <rect x="0" y="74" width="34" height="14" fill={C.red} />
        <rect x="-4" y="6" width="42" height="16" fill="#3b3b3b" />
        <rect x="6" y="-8" width="22" height="14" fill="#ffe9a0" />
        <path d="M-6 -8 L17 -26 L40 -8 Z" fill={C.red} />
      </g>
      <g transform={`translate(867 91) rotate(${beam})`}>
        <path d="M0 0 L160 -40 L160 34 Z" fill="url(#beam)" />
      </g>
    </svg>
  );
};

type PanelKind = 0 | 1 | 2 | 3;
/** Four storyboard frames; `color` 0..1 morphs a pencil sketch into the final art style. */
export const PanelArt: React.FC<{ kind: PanelKind; color: number }> = ({ kind, color }) => {
  const skies = ["#e8925a", "#8fc8e0", "#3f78c2", "#2b1d4f"];
  const grounds = ["#6b3b2a", "#e8cf8f", "#2e4f8f", "#14102c"];
  const sketch = "#7c776d";
  return (
    <svg width="100%" height="100%" viewBox="0 0 200 140">
      <rect width="200" height="140" fill="#f4f1ea" />
      <g opacity={color}>
        <rect width="200" height="96" fill={skies[kind]} />
        <rect y="96" width="200" height="44" fill={grounds[kind]} />
      </g>
      <g stroke={sketch} strokeWidth="2" fill="none" opacity={1 - color * 0.75}>
        <path d="M0 96 L200 96" />
      </g>
      {kind === 0 && (
        <g>
          <circle cx="150" cy="60" r="18" fill={color > 0.5 ? "#ffd27a" : "none"} stroke={sketch} strokeWidth="2" />
          <path d="M20 96 L60 60 L100 96 M80 96 L120 70 L160 96" stroke={color > 0.5 ? "#4a2a1e" : sketch} strokeWidth="3" fill="none" />
        </g>
      )}
      {kind === 1 && (
        <g>
          <path d="M120 30 l20 10 l-20 10 z" fill={color > 0.5 ? "#e2462a" : "none"} stroke={sketch} strokeWidth="2" />
          <path d="M130 50 Q110 80 90 112" stroke={sketch} strokeWidth="1.5" fill="none" />
          <circle cx="80" cy="108" r="7" fill={color > 0.5 ? "#f1b23c" : "none"} stroke={sketch} strokeWidth="2" />
        </g>
      )}
      {kind === 2 && (
        <g fill={color > 0.5 ? "#f2e6c4" : "none"} stroke={sketch} strokeWidth="2">
          <rect x="30" y="50" width="22" height="46" />
          <rect x="60" y="34" width="26" height="62" />
          <rect x="94" y="58" width="20" height="38" />
          <rect x="124" y="40" width="28" height="56" />
        </g>
      )}
      {kind === 3 && (
        <g stroke={color > 0.5 ? "#7ef0ff" : sketch} strokeWidth="3" fill="none">
          <path d="M40 96 L40 50 M60 96 L60 40 M140 96 L140 56 M160 96 L160 44" />
          <path d="M70 70 L130 70" stroke={color > 0.5 ? "#ff6fd8" : sketch} />
        </g>
      )}
    </svg>
  );
};

export const Girl: React.FC = () => (
  <svg width="70" height="150" viewBox="0 0 70 150">
    <circle cx="35" cy="26" r="20" fill="#3a2418" />
    <circle cx="35" cy="30" r="15" fill="#f1c9a1" />
    <rect x="20" y="10" width="30" height="12" rx="6" fill="#3a2418" />
    <path d="M14 52 L56 52 L62 112 L8 112 Z" fill="#f2c02f" />
    <rect x="18" y="112" width="11" height="34" fill="#2c2c2c" />
    <rect x="41" y="112" width="11" height="34" fill="#2c2c2c" />
  </svg>
);

export const Train: React.FC = () => (
  <svg width="170" height="100" viewBox="0 0 170 100">
    <rect x="10" y="30" width="110" height="44" fill="#2b2b2b" />
    <rect x="80" y="10" width="44" height="64" fill="#8a2a22" />
    <rect x="22" y="12" width="20" height="20" fill="#3a3a3a" />
    <rect x="124" y="46" width="34" height="28" fill="#1e1e1e" />
    {[30, 70, 110, 145].map((x) => (
      <circle key={x} cx={x} cy="80" r="14" fill="#c9a24a" stroke="#1e1e1e" strokeWidth="4" />
    ))}
  </svg>
);

export const Rocket: React.FC = () => (
  <svg width="70" height="150" viewBox="0 0 70 150">
    <path d="M35 4 C55 30 56 70 50 110 L20 110 C14 70 15 30 35 4 Z" fill="#f1ede4" />
    <circle cx="35" cy="54" r="9" fill="#3466a8" />
    <path d="M20 90 L4 124 L22 112 Z M50 90 L66 124 L48 112 Z" fill="#e2462a" />
    <path d="M24 112 L46 112 L35 146 Z" fill="#f2a33a" />
  </svg>
);

export const Computer: React.FC = () => (
  <svg width="130" height="120" viewBox="0 0 130 120">
    <rect x="10" y="4" width="110" height="80" rx="6" fill="#d8d0bb" />
    <rect x="22" y="14" width="86" height="56" fill="#1c2a22" />
    <path d="M32 32 L52 32 M32 44 L70 44 M32 56 L48 56" stroke="#4ef08a" strokeWidth="4" />
    <rect x="0" y="90" width="130" height="24" rx="4" fill="#bdb39b" />
  </svg>
);

export const Speaker: React.FC<{ t: number }> = ({ t }) => (
  <svg width="170" height="120" viewBox="0 0 170 120">
    <path d="M10 40 L40 40 L80 10 L80 110 L40 80 L10 80 Z" fill={C.purple} />
    {[0, 1, 2].map((i) => (
      <path
        key={i}
        d={`M${96 + i * 22} ${30 - i * 8} Q${120 + i * 26} 60 ${96 + i * 22} ${90 + i * 8}`}
        stroke="#c58ad0"
        strokeWidth="6"
        fill="none"
        opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 5 - i))}
      />
    ))}
  </svg>
);

export const Icon: React.FC<{ kind: string; color?: string; size?: number }> = ({ kind, color = "#fff", size = 40 }) => {
  const s = { stroke: color, strokeWidth: 4, fill: "none", strokeLinecap: "round" as const };
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      {kind === "globe" && (
        <g {...s}>
          <circle cx="20" cy="20" r="15" />
          <path d="M5 20 H35 M20 5 C12 14 12 26 20 35 M20 5 C28 14 28 26 20 35" />
        </g>
      )}
      {kind === "hourglass" && (
        <g {...s}>
          <path d="M10 5 H30 M10 35 H30 M12 5 C12 16 28 18 28 20 C28 22 12 24 12 35 M28 5 C28 16 12 18 12 20" />
        </g>
      )}
      {kind === "calendar" && (
        <g {...s}>
          <rect x="6" y="9" width="28" height="25" rx="3" />
          <path d="M6 16 H34 M13 5 V12 M27 5 V12 M12 23 H16 M19 23 H23 M26 23 H30 M12 29 H16" />
        </g>
      )}
      {kind === "brush" && (
        <g {...s}>
          <path d="M30 6 L16 24 M14 26 C8 26 7 34 5 35 C12 36 18 32 18 28 Z" />
        </g>
      )}
      {kind === "note" && (
        <g {...s}>
          <path d="M16 30 V8 L32 5 V27" />
          <circle cx="12" cy="30" r="4" />
          <circle cx="28" cy="27" r="4" />
        </g>
      )}
      {kind === "pencil" && (
        <g {...s}>
          <path d="M8 32 L10 24 L28 6 L34 12 L16 30 Z" />
        </g>
      )}
      {kind === "scissors" && (
        <g {...s}>
          <circle cx="10" cy="29" r="5" />
          <circle cx="10" cy="11" r="5" />
          <path d="M14 26 L34 8 M14 14 L34 32" />
        </g>
      )}
    </svg>
  );
};
