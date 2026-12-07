import React from "react";
import { C, SERIF, TAGS, pop, tw } from "../timeline";
import { Icon } from "./Art";

/** The five constraint cards laid on the desk in front of the book; ticked off one by one. */
export const Tags: React.FC<{ t: number }> = ({ t }) => {
  const visible = t >= 10.2;
  if (!visible) return null;
  const gone = t > 31.4 && t < 35.6 ? tw(t, 31.4, 31.9) : 0;
  return (
    <>
      {TAGS.map((g, i) => {
        const inP = pop(t, 10.4 + i * 0.16, 0.45);
        const back = t >= 35.5 ? pop(t, 36.4 + i * 0.12, 0.4) : 1;
        const tick = pop(t, 24.7 + i * 0.3, 0.35);
        const s = inP * (t >= 35.5 ? back : 1) * (1 - gone);
        if (s <= 0) return null;
        const x = -560 + i * 280;
        return (
          <div
            key={g.label}
            style={{
              position: "absolute",
              left: x - 110,
              top: 330 + Math.abs(i - 2) * -6,
              width: 230,
              height: 74,
              background: C.paper,
              borderRadius: 4,
              boxShadow: "0 10px 14px rgba(0,0,0,0.45)",
              transform: `rotate(${(i - 2) * 2.5}deg) skewX(${(i - 2) * -5}deg) scale(${s})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              fontFamily: SERIF,
              fontWeight: 900,
              fontSize: 32,
              color: g.color,
            }}
          >
            <Icon kind={g.icon} color={g.color} size={34} />
            {g.label}
            {tick > 0 && (
              <div style={{ position: "absolute", right: -14, top: -30, transform: `scale(${tick})` }}>
                <svg width="56" height="56" viewBox="0 0 40 40">
                  <path d="M6 20 L16 30 L36 6" stroke={C.red} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
};
