import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Book } from "./components/Book";
import { Caption } from "./components/Caption";
import { Dialogue, NotEqual } from "./components/Dialogue";
import { OmniBox } from "./components/OmniBox";
import { Papers } from "./components/Papers";
import { Table, Vignette } from "./components/Table";
import { Tags } from "./components/Tags";
import { keys, tw } from "./timeline";

// World layout (px): the machine on the left, the prompt book on the right.
const BOX = { x: 600, y: 560 };
const BOOK = { x: 1700, y: 600 };

/** Camera keyframes [seconds, value]. */
const CAM_X: [number, number][] = [
  [0, 640], [3.3, 660], [4.3, 1700], [26.4, 1700], [27.6, 1250], [30.8, 1250], [32.2, 1500], [35.5, 1620], [38.2, 1680],
];
const CAM_Y: [number, number][] = [
  [0, 540], [4.3, 600], [7.8, 610], [8.6, 730], [10.0, 730], [11.0, 690], [19.8, 680], [26.4, 680], [27.6, 640], [32.2, 680], [38.2, 690],
];
const CAM_S: [number, number][] = [
  [0, 1.22], [3.3, 1.16], [4.3, 0.98], [7.8, 1.0], [8.6, 1.18], [10.0, 1.12], [11.0, 0.95], [19.8, 1.04], [26.4, 1.06], [27.6, 0.62], [30.8, 0.66],
  [32.2, 0.8], [35.5, 0.86], [38.2, 0.92],
];

export const PopupBook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const cx = keys(t, CAM_X);
  const cy = keys(t, CAM_Y);
  const s = keys(t, CAM_S);
  // gentle hand-held drift
  const dx = Math.sin(t * 0.7) * 6;
  const dy = Math.cos(t * 0.5) * 4;

  const showBox = t < 8.5 || t > 26.3;
  const fadeIn = tw(t, 0, 0.35);

  return (
    <AbsoluteFill style={{ background: "#2a180c", overflow: "hidden" }}>
      <Table />
      <AbsoluteFill style={{ opacity: fadeIn }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transformOrigin: "0 0",
            transform: `translate(${960 - cx * s + dx}px, ${540 - cy * s + dy}px) scale(${s})`,
          }}
        >
          {showBox && (
            <div style={{ position: "absolute", left: BOX.x, top: BOX.y }}>
              <OmniBox t={t} />
            </div>
          )}
          <div style={{ position: "absolute", left: BOOK.x, top: BOOK.y, opacity: tw(t, 3.4, 3.9) }}>
            <Book t={t} />
            <Tags t={t} />
            <Dialogue t={t} />
          </div>
          <div style={{ position: "absolute", left: 1150, top: 560 }}>
            <NotEqual t={t} />
          </div>
          <Papers t={t} originX={BOX.x} originY={BOX.y} />
        </div>
      </AbsoluteFill>
      <Vignette />
      <Caption t={t} />
    </AbsoluteFill>
  );
};
