import React from "react";
import { Composition } from "remotion";
import { PopupBook } from "./PopupBook";
import { DURATION_FRAMES, FPS } from "./timeline";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PopupBook"
    component={PopupBook}
    durationInFrames={DURATION_FRAMES}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
