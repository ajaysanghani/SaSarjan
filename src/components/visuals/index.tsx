import { Kitchen } from "./Kitchen";
import { NightSky } from "./NightSky";
import { SevenFrames } from "./SevenFrames";
import { Stepwell } from "./Stepwell";
import { Street } from "./Street";
import { WorkSheet } from "./WorkSheet";

/** The drawing on each initiative page, by the `visual` key in src/content/initiatives.ts. */
export const visuals: Record<string, React.ComponentType> = {
  "night-sky": NightSky,
  stepwell: Stepwell,
  "work-sheet": WorkSheet,
  street: Street,
  "seven-frames": SevenFrames,
  kitchen: Kitchen,
};
