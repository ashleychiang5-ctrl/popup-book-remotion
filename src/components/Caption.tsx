import React from "react";
import { AbsoluteFill } from "remotion";
import { CAPTIONS, SERIF, tw } from "../timeline";

/** Bottom subtitle card: cream paper chip, bold serif ink text. */
export const Caption: React.FC<{ t: number }> = ({ t }) => {
  const c = CAPTIONS.find((x) => t >= x.from && t < x.to);
  if (!c) return null;
  const inP = tw(t, c.from, c.from + 0.18);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center" }}>
      <div
        style={{
          marginBottom: 74,
          padding: "14px 34px 16px",
          background: "#f6f0e2",
          borderRadius: 8,
          boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
          fontFamily: SERIF,
          fontWeight: 900,
          fontSize: 46,
          letterSpacing: 2,
          color: "#16130f",
          opacity: inP,
          transform: `translateY(${(1 - inP) * 10}px)`,
        }}
      >
        {c.text}
      </div>
    </AbsoluteFill>
  );
};
