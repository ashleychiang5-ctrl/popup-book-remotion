import React from "react";
import { C, SERIF, pop, tw } from "../timeline";
import { Icon } from "./Art";

const Label: React.FC<{ text: string; x: number; y: number; s: number; mono?: boolean }> = ({ text, x, y, s, mono }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `translate(-50%,-50%) rotate(-4deg) scale(${s})`,
      padding: "18px 34px",
      background: C.paper,
      boxShadow: "0 12px 16px rgba(0,0,0,0.45)",
      fontFamily: mono ? "monospace" : SERIF,
      fontWeight: mono ? 600 : 900,
      fontSize: mono ? 34 : 52,
      color: C.ink,
      borderRadius: 3,
    }}
  >
    {text}
  </div>
);

const Bubble: React.FC<{ x: number; y: number; color: string; icon: string; start: number; t: number; flip?: boolean }> = ({
  x,
  y,
  color,
  icon,
  start,
  t,
  flip,
}) => {
  const s = pop(t, start, 0.4);
  const out = tw(t, start + 1.1, start + 1.5);
  if (s <= 0 || out >= 1) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y - out * 60,
        transform: `translate(-50%,-50%) scale(${s * (1 - out * 0.3)})`,
        opacity: 1 - out,
      }}
    >
      <div
        style={{
          width: 120,
          height: 100,
          borderRadius: "50%",
          background: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 10px 14px rgba(0,0,0,0.4)",
          position: "relative",
        }}
      >
        <Icon kind={icon} size={54} />
        <div
          style={{
            position: "absolute",
            bottom: -16,
            [flip ? "right" : "left"]: 26,
            width: 0,
            height: 0,
            borderLeft: "14px solid transparent",
            borderRight: "14px solid transparent",
            borderTop: `22px solid ${color}`,
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
};

/** "我" ↔ "+Gemini": back-and-forth speech bubbles beside the book (shot 2). */
export const Dialogue: React.FC<{ t: number }> = ({ t }) => {
  if (t < 3.9 || t > 9.2) return null;
  const lIn = pop(t, 4.0, 0.45);
  const rIn = pop(t, 4.3, 0.45);
  const out = 1 - tw(t, 8.6, 9.1);
  return (
    <>
      <Label text="我" x={-640} y={200} s={lIn * out} />
      <Label text="+Gemini" x={640} y={200} s={rIn * out} mono />
      <Bubble t={t} start={4.4} x={-640} y={30} color={C.green} icon="globe" />
      <Bubble t={t} start={4.9} x={640} y={30} color={C.orange} icon="hourglass" flip />
      <Bubble t={t} start={5.4} x={-650} y={-60} color={C.red} icon="calendar" />
      <Bubble t={t} start={5.9} x={650} y={-60} color={C.blue} icon="pencil" flip />
      <Bubble t={t} start={6.5} x={-620} y={20} color={C.purple} icon="scissors" />
    </>
  );
};

/** Red "≠" between the generic machine and the pop-up book. */
export const NotEqual: React.FC<{ t: number }> = ({ t }) => {
  const s = pop(t, 28.9, 0.45) * (1 - tw(t, 31.8, 32.2));
  if (s <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translate(-50%,-50%) scale(${s}) rotate(-6deg)`,
        fontSize: 190,
        fontWeight: 900,
        color: C.red,
        fontFamily: "sans-serif",
        textShadow: "0 8px 12px rgba(0,0,0,0.45)",
      }}
    >
      ≠
    </div>
  );
};
