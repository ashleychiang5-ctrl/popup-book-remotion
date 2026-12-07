import React from "react";
import { C, SERIF, TAGS, keys, pop, tw } from "../timeline";
import { Computer, Girl, PanelArt, Rocket, SeaScene, Speaker, Train } from "./Art";

const PW = 1000; // page width
const PD = 360; // half-page depth
const BORDER = 16;

/** An element standing up out of the front page (pop-up piece), hinged at its bottom edge. */
const Standee: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  up: number; // 0 flat … 1 upright
  yaw?: number;
  children: React.ReactNode;
}> = ({ x, y, w, h, up, yaw = 0, children }) => (
  <div
    style={{
      position: "absolute",
      left: x - w / 2,
      top: y - h,
      width: w,
      height: h,
      transformOrigin: "50% 100%",
      transform: `rotateX(${-88 * up}deg) rotateY(${yaw}deg)`,
      transformStyle: "preserve-3d",
      opacity: up > 0.02 ? 1 : 0,
    }}
  >
    {children}
  </div>
);

const Half: React.FC<{ children?: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: C.teal,
      borderRadius: 6,
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: BORDER,
        background: `linear-gradient(180deg, ${C.paper}, ${C.paperDark})`,
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  </div>
);

/**
 * The prompt "book". One 3D object that plays several roles:
 *  4.0–7.8  open & flat: blank pages that collect coloured constraint layers
 *  7.8–8.6  folds shut → teal cover "视频生成提示词" with coloured index tabs
 * 10.0–12   opens into a pop-up book; 12+ the pop-up pieces rise
 * 31–35.5   shut again under the paper flood; 35.5 bursts open for the finale
 */
export const Book: React.FC<{ t: number }> = ({ t }) => {
  // back-half fold angle: 0 flat, -180 closed, -90 upright
  const ang = keys(t, [
    [7.8, 0],
    [8.6, -180],
    [10.0, -180],
    [11.0, -90],
    [31.6, -90],
    [32.6, -180],
    [35.5, -180],
    [36.4, -90],
  ]);
  const popped = t >= 35.5 ? tw(t, 35.8, 36.6) : 1; // finale re-rise
  const closedMid = (s: number, e: number) => (t > s && t < e ? 0 : 1);
  const hide = closedMid(31.9, 35.6);

  const sceneReveal = tw(t, 12.0, 13.0) * (t >= 35.5 ? tw(t, 36.0, 36.8) : 1);
  const wave = tw(t, 12.3, 12.9) * popped;
  const grass = tw(t, 12.5, 13.1) * popped;
  const girlUp = tw(t, 12.7, 13.3) * popped;
  const girlX = keys(t, [[14.4, 560], [15.2, 880]]);
  const strip = tw(t, 14.6, 15.5) * popped;
  const labels = tw(t, 16.9, 17.5);
  const colorize = (i: number) => tw(t, 19.9 + i * 0.25, 20.6 + i * 0.25);
  const prop = (i: number) => tw(t, 17.2 + i * 0.3, 17.8 + i * 0.3, 0, 1) * popped;
  const speaker = pop(t, 22.5, 0.5) * (t >= 35.5 ? tw(t, 36.2, 36.8) : 1);
  const years = ["1920", "1969", "1998", "2088"];
  const styles = ["胶片", "水彩", "像素", "霓虹"];

  // coloured constraint sheets landing on the open book (shot 2)
  const sheets = [C.green, C.orange, C.red, C.teal];
  const sheetGone = tw(t, 7.6, 7.9);

  // closed-book index tabs
  const tabs = t > 8.2 && t < 10.4 ? 1 : t > 32.4 && t < 35.6 ? 1 : 0;

  return (
    <div style={{ position: "absolute", left: 0, top: 0 }}>
      {/* contact shadow */}
      <div
        style={{
          position: "absolute",
          left: -640,
          top: -40,
          width: 1280,
          height: 380,
          background: "rgba(10,5,0,0.55)",
          filter: "blur(30px)",
          borderRadius: 40,
        }}
      />
      <div style={{ position: "absolute", left: 0, top: 0, perspective: 2300, perspectiveOrigin: "50% -200px" }}>
        <div
          style={{
            position: "absolute",
            left: -PW / 2,
            top: -PD,
            width: PW,
            height: PD * 2,
            transformStyle: "preserve-3d",
            transform: "rotateX(52deg)",
          }}
        >
          {/* front half */}
          <div style={{ position: "absolute", left: 0, top: PD, width: PW, height: PD, transformStyle: "preserve-3d" }}>
            <Half />
            {/* closed-book index tabs */}
            {tabs > 0 &&
              TAGS.map((g, i) => (
                <div
                  key={g.label}
                  style={{
                    position: "absolute",
                    left: 150 + i * 165,
                    top: PD - 4,
                    width: 46,
                    height: 34,
                    background: g.color,
                    borderRadius: "0 0 4px 4px",
                  }}
                />
              ))}
            {/* pop-up pieces */}
            {hide > 0 && (
              <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
                <Standee x={PW / 2} y={40} w={PW - 60} h={70} up={wave}>
                  <svg width="100%" height="100%" viewBox="0 0 940 70" preserveAspectRatio="none">
                    <path d={`M0 70 L0 30 ${Array.from({ length: 12 }).map((_, i) => `Q${i * 80 + 40} 0 ${i * 80 + 80} 30`).join(" ")} L940 70 Z`} fill="#2b6f86" />
                  </svg>
                </Standee>
                <Standee x={PW / 2} y={80} w={PW - 60} h={56} up={grass}>
                  <svg width="100%" height="100%" viewBox="0 0 940 56" preserveAspectRatio="none">
                    <path d={`M0 56 L0 24 ${Array.from({ length: 24 }).map((_, i) => `L${i * 40 + 20} ${i % 2 ? 26 : 6} L${i * 40 + 40} 24`).join(" ")} L940 56 Z`} fill="#4f8a3a" />
                  </svg>
                </Standee>
                {/* accordion film strip */}
                {[0, 1, 2, 3].map((i) => (
                  <Standee key={i} x={230 + i * 180} y={170} w={190} h={150} up={strip} yaw={i % 2 ? -14 : 14}>
                    <div style={{ position: "absolute", inset: 0, background: "#e9e6de", border: "4px solid #f6f4ef", boxShadow: "0 0 0 1px #b8b2a4" }}>
                      <div style={{ position: "absolute", left: 8, right: 8, top: 22, bottom: 8 }}>
                        <PanelArt kind={i as 0 | 1 | 2 | 3} color={colorize(i)} />
                      </div>
                      <div style={{ position: "absolute", left: 8, top: 2, fontFamily: SERIF, fontSize: 14, fontWeight: 700, color: C.ink, opacity: labels }}>
                        镜头{i + 1}
                      </div>
                      <div style={{ position: "absolute", right: 8, top: 0, fontFamily: SERIF, fontSize: 17, fontWeight: 900, color: C.red, opacity: labels }}>
                        {years[i]}
                      </div>
                      <div
                        style={{
                          position: "absolute",
                          left: 60,
                          top: -26,
                          padding: "2px 10px",
                          background: C.blue,
                          color: "#fff",
                          fontFamily: SERIF,
                          fontSize: 14,
                          opacity: colorize(i),
                        }}
                      >
                        {styles[i]}
                      </div>
                    </div>
                  </Standee>
                ))}
                {/* era props */}
                <Standee x={170} y={300} w={150} h={88} up={prop(0)}>
                  <Train />
                </Standee>
                <Standee x={400} y={300} w={52} h={112} up={prop(1)}>
                  <Rocket />
                </Standee>
                <Standee x={640} y={300} w={110} h={100} up={prop(2)}>
                  <Computer />
                </Standee>
                <Standee x={girlX} y={girlX > 700 ? 300 : 120} w={64} h={138} up={girlUp}>
                  <Girl />
                </Standee>
                <Standee x={-40} y={250} w={150} h={106} up={Math.min(speaker, 1.1)}>
                  <Speaker t={t} />
                </Standee>
              </div>
            )}
            {/* coloured layers dropping on the open book */}
            {t > 6.3 && t < 7.95 &&
              sheets.map((col, i) => {
                const d = tw(t, 6.4 + i * 0.22, 6.85 + i * 0.22);
                return (
                  <div
                    key={col}
                    style={{
                      position: "absolute",
                      left: 40 + i * 10,
                      top: -PD + 40 + i * 26 - (1 - d) * 420,
                      width: PW - 80 - i * 20,
                      height: PD * 2 - 80 - i * 52,
                      background: col,
                      opacity: d * (1 - sheetGone),
                      boxShadow: "0 -4px 10px rgba(0,0,0,0.25)",
                      transform: "translateZ(2px)",
                    }}
                  />
                );
              })}
          </div>

          {/* back half (hinged on the spine) */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: PW,
              height: PD,
              transformOrigin: "50% 100%",
              transform: `rotateX(${ang}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* inside page */}
            <Half style={{ backfaceVisibility: "hidden" }}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  clipPath: `inset(${(1 - sceneReveal) * 100}% 0 0 0)`,
                }}
              >
                <SeaScene t={t} w={PW - BORDER * 2} h={PD - BORDER * 2} />
              </div>
            </Half>
            {/* cover */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                transform: "rotateX(180deg)",
                backfaceVisibility: "hidden",
                background: `linear-gradient(160deg, ${C.teal}, ${C.tealDeep})`,
                borderRadius: 6,
                boxShadow: "inset 0 0 0 3px #2d5563",
              }}
            >
              <div style={{ position: "absolute", inset: 26, border: `2px solid ${C.gold}`, borderRadius: 4 }} />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: SERIF,
                  fontWeight: 900,
                  fontSize: 84,
                  letterSpacing: 10,
                  color: C.gold,
                  textShadow: "0 2px 0 #8a6420",
                }}
              >
                视频生成提示词
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
