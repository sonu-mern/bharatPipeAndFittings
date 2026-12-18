import {
  PiPipe,
  PiStack,
  PiVinylRecord,
  PiPipeWrench,
  PiHexagon,
  PiGauge,
  PiRecycle,
  PiFlask,
} from "react-icons/pi";

// Icon for each product `icon` key in allProducts.js
export const productIcons = {
  pipe: PiPipe,
  plate: PiStack,
  flange: PiVinylRecord,
  fitting: PiPipeWrench,
  forged: PiHexagon,
  valve: PiGauge,
  scrap: PiRecycle,
  grade: PiFlask,
};

export const getProductIcon = (key) => productIcons[key] || PiStack;
