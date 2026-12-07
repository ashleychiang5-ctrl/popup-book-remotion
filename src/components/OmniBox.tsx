import React from "react";
import { C, HAND, SERIF, keys, pop, tw } from "../timeline";

const W = 520; // box width
const H = 380; // box height
const D = 360; // box depth

const face: React.CSSProperties = {
  position: "absolute",
  background: "linear-gradient(160deg,#ddd5c2,#c9bea6)",
  border: "2px solid #8f8470",
  boxSizing: "border-box",
};

const Rivet: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 10,
      height: 10,
      borderRadius: 5,
      background: "#6d6455",
    }}
  />
);

/** Red rejection paper with a hand-drawn circled cross. */
export const RejectSlip: React.FC<{ mark: number }> = ({ mark }) => (
  <div
    style={{
      width: 230,
      height: 120,
      background: "#efeae0",
      borderRadius: 4,
      boxShadow: "0 8px 14px rgba(0,0,0,0.4)",
      position: "relative",
      transform: "skewX(-18deg)",
    }}
  >
    {[0, 1, 2, 3].map((i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: 20,
          top: 22 + i * 18,
          width: 110 - i * 12,
          height: 5,
          background: "#bdb6a8",
          borderRadius: 3,
        }}
      />
    ))}
    <div
      style={{
        position: "absolute",
        right: 26,
        top: 26,
        width: 66,
        height: 66,
        borderRadius: 33,
        border: `6px solid ${C.red}`,
        transform: `scale(${mark})`,
        opacity: mark > 0 ? 1 : 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: C.red,
        fontSize: 52,
        fontWeight: 900,
        fontFamily: "sans-serif",
      }}
    >
      ✕
    </div>
  </div>
);

/**
 * The "OMNI · AI VIDEO MODEL" machine. Rendered as a CSS 3D box sitting on the desk.
 * Shot 1: a one-line prompt card is fed in, the crank turns, a rejected slip comes out and gets stamped.
 * Shot 10-11: it reappears, gets the "平均水平" label, then crumples.
 */
export const OmniBox: React.FC<{ t: number }> = ({ t }) => {
  // crank rotation while processing
  const crank = tw(t, 1.0, 2.4, 0, 720);
  // squash + crumple at 30.8s
  const crush = tw(t, 30.8, 31.5);
  const squash = 1 - crush * 0.28;
  const tilt = crush * 9;
  const hum = Math.sin(t * 40) * tw(t, 1.0, 2.4) * (1 - tw(t, 2.3, 2.45)) * 2;

  // note card fed into the top slot
  const feed = tw(t, 0.2, 1.25);
  const cardX = keys(t, [[0, 330], [0.6, 250], [1.25, 0]]);
  const cardY = keys(t, [[0, 120], [0.6, 40], [1.25, -250]]);
  const cardS = 1 - feed * 0.55;
  const cardOpacity = 1 - tw(t, 1.1, 1.3);

  // slip comes out of the front slot, then the stamp
  const slipOut = tw(t, 1.9, 2.4);
  const stampDown = keys(t, [[2.45, -420], [2.75, -40], [2.95, -40], [3.3, -480]]);
  const stampOn = t > 2.3 && t < 3.5;
  const mark = pop(t, 2.78, 0.3);

  const avg = pop(t, 28.75, 0.4);

  return (
    <div style={{ position: "absolute", left: 0, top: 0 }}>
      {/* contact shadow */}
      <div
        style={{
          position: "absolute",
          left: -330,
          top: 150,
          width: 700,
          height: 140,
          borderRadius: "50%",
          background: "rgba(10,5,0,0.55)",
          filter: "blur(26px)",
          transform: `scaleX(${1 + crush * 0.2})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          perspective: 2400,
          transform: `translate(${hum}px,0) rotate(${tilt}deg) scaleY(${squash})`,
          transformOrigin: "0 190px",
        }}
      >
        <div
          style={{
            position: "absolute",
            transformStyle: "preserve-3d",
            transform: "rotateX(-14deg) rotateY(-24deg)",
          }}
        >
          {/* front */}
          <div
            style={{
              ...face,
              width: W,
              height: H,
              left: -W / 2,
              top: -H / 2,
              transform: `translateZ(${D / 2}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Rivet x={14} y={14} />
            <Rivet x={W - 28} y={14} />
            <Rivet x={14} y={H - 28} />
            <Rivet x={W - 28} y={H - 28} />
            <div
              style={{
                marginTop: 92,
                fontFamily: SERIF,
                fontSize: 104,
                letterSpacing: 26,
                color: "#2f2a22",
                paddingLeft: 26,
                fontWeight: 500,
              }}
            >
              OMNI
            </div>
            <div style={{ fontFamily: SERIF, fontSize: 20, letterSpacing: 6, color: "#3c352b", marginTop: 6 }}>
              AI VIDEO MODEL
            </div>
            <div style={{ marginTop: 38, width: 300, height: 16, background: "#1a1713", borderRadius: 2 }} />
            {avg > 0 && (
              <div
                style={{
                  position: "absolute",
                  left: 160,
                  top: 214,
                  padding: "8px 16px",
                  background: C.paper,
                  boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
                  fontFamily: SERIF,
                  fontWeight: 900,
                  fontSize: 38,
                  color: C.ink,
                  transform: `rotate(-4deg) scale(${avg})`,
                }}
              >
                平均水平
              </div>
            )}
          </div>
          {/* top */}
          <div
            style={{
              ...face,
              width: W,
              height: D,
              left: -W / 2,
              top: -D / 2,
              transform: `rotateX(90deg) translateZ(${H / 2}px)`,
              background: "linear-gradient(180deg,#e8e1d0,#d6ccb6)",
            }}
          >
            <div style={{ position: "absolute", left: 120, top: D / 2 - 8, width: 280, height: 14, background: "#24201a" }} />
          </div>
          {/* right side */}
          <div
            style={{
              ...face,
              width: D,
              height: H,
              left: -D / 2,
              top: -H / 2,
              transform: `rotateY(90deg) translateZ(${W / 2}px)`,
              background: "linear-gradient(160deg,#b9ae96,#a39780)",
            }}
          >
            {/* crank */}
            <div
              style={{
                position: "absolute",
                left: D / 2 - 6,
                top: H / 2 - 6,
                width: 12,
                height: 12,
                transform: `rotate(${crank}deg)`,
                transformOrigin: "6px 6px",
              }}
            >
              <div style={{ position: "absolute", left: 2, top: -50, width: 10, height: 58, background: "#8a5a2b", borderRadius: 4 }} />
              <div style={{ position: "absolute", left: -8, top: -66, width: 28, height: 22, background: C.orange, borderRadius: 6 }} />
            </div>
          </div>
        </div>
      </div>

      {/* rejected slip out of the front slot */}
      {t > 1.85 && t < 30.9 && (
        <div style={{ position: "absolute", left: -150 + slipOut * -20, top: 120 + slipOut * 150 }}>
          <RejectSlip mark={mark} />
        </div>
      )}

      {/* rubber stamp */}
      {stampOn && (
        <div style={{ position: "absolute", left: 20, top: 140 + stampDown, width: 120, height: 220 }}>
          <div style={{ position: "absolute", left: 38, top: 0, width: 46, height: 46, borderRadius: 23, background: "#c98a3c" }} />
          <div style={{ position: "absolute", left: 50, top: 40, width: 22, height: 90, background: "#b57b34" }} />
          <div style={{ position: "absolute", left: 0, top: 126, width: 122, height: 60, background: C.orange, borderRadius: 6, boxShadow: "0 10px 16px rgba(0,0,0,0.45)" }} />
        </div>
      )}

      {/* one-line prompt card */}
      {cardOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            left: cardX,
            top: cardY,
            transform: `scale(${cardS}) rotate(${-6 + feed * 6}deg)`,
            opacity: cardOpacity,
            width: 300,
            height: 190,
            background: C.paper,
            boxShadow: "0 10px 18px rgba(0,0,0,0.45)",
            borderRadius: 4,
            padding: "14px 20px",
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontFamily: SERIF, fontSize: 18, color: "#5b5245", borderBottom: "2px solid #cdbf9f", paddingBottom: 6 }}>
            一句话提示词
          </div>
          <div style={{ fontFamily: HAND, fontSize: 34, color: "#2a2520", marginTop: 26, fontStyle: "italic" }}>
            海边，女孩，电影感
          </div>
        </div>
      )}
    </div>
  );
};
