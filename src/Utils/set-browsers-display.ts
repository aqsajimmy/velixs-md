import { BROWSERS_DISPLAY } from "../Defaults/index.js";

// macOS, Ubuntu or Anystring
export const setBrowsers = (name: string = "VelixS") => {
  BROWSERS_DISPLAY.BROWSERS = name;
};
