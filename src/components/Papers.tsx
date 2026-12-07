import React from "react";
import { rand, tw } from "../timeline";

const Sheet: React.FC<{ seed: number }> = ({ seed }) => (
  <div
    style={{
      width: 210,
      height: 150,
      background: "#ece8df",
      borderRadius: 3,
      boxShadow: "0 10px 14px rgba(0,0,0,0.4)",
      padding: "16px 18px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      gap: 8,
    }}
  >
    {Array.from({ length: 7 }).map((_, i) => (
      <div key={i} style={{ height: 5, borderRadius: 3, background: "#b9b3a6", width: `${60 + rand(seed * 13 + i) * 40}%` }} />
    ))}
  </div>
);

/**
 * Generic "average" content: pages burst out of the crushed OMNI box, then rain over the desk.
 * World coordinates; (originX, originY) is the box.
 */
export const Papers: React.FC<{ t: number; originX: number; originY: number }> = ({ t, originX, originY }) => {
  if (t < 30.9) return null;
  const N = 46;
  return (
    <>
      {Array.from({ length: N }).map((_, i) => {
        const burst = i < 16;
        const start = burst ? 30.95 + i * 0.04 : 32.0 + (i - 16) * 0.07;
        const p = tw(t, start, start + 0.9);
        if (p <= 0) return null;
        const tx = 300 + rand(i) * 2300;
        const ty = 120 + rand(i + 99) * 860;
        // finale: pages near the book slide outward
        const clear = tw(t, 35.6, 36.6);
        const bx = 1700;
        const push = tx > 1050 && tx < 2350 && ty < 900 ? (tx < bx ? -1 : 1) * 520 * clear : 0;
        const sx = burst ? originX : tx + (rand(i + 7) - 0.5) * 300;
        const sy = burst ? originY - 80 : -600;
        const x = sx + (tx - sx) * p + push;
        const y = sy + (ty - sy) * p - Math.sin(p * Math.PI) * (burst ? 260 : 0);
        const rot = (rand(i + 3) - 0.5) * 80 + (1 - p) * (rand(i + 5) - 0.5) * 360;
        return (
          <div key={i} style={{ position: "absolute", left: x - 105, top: y - 75, transform: `rotate(${rot}deg)` }}>
            <Sheet seed={i} />
          </div>
        );
      })}
    </>
  );
};
