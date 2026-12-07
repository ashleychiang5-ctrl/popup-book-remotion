import React from "react";
import { AbsoluteFill } from "remotion";

/** Warm wooden desk with grain and a soft spotlight vignette (screen space). */
export const Table: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "repeating-linear-gradient(176deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.0) 3px, rgba(255,255,255,0.025) 7px, rgba(0,0,0,0.04) 13px)," +
        "repeating-linear-gradient(178deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0) 40px, rgba(0,0,0,0.06) 95px)," +
        "linear-gradient(180deg, #3a2414 0%, #5c3a22 45%, #6a4428 70%, #4a2e1a 100%)",
    }}
  />
);

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background:
        "radial-gradient(ellipse 75% 70% at 50% 55%, rgba(0,0,0,0) 40%, rgba(10,5,2,0.55) 85%, rgba(5,2,0,0.8) 100%)",
    }}
  />
);
