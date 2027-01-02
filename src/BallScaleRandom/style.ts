import { keyframes } from '@emotion/react';
import { balls, globalAnimation } from '../mixins';
import type { Grid } from '../types';

const size = '60px';

const ballScaleRandom = keyframes({
  '0%': {
    opacity: 1,
    transform: 'scale(0)',
  },
  '100%': {
    opacity: 0,
    transform: 'scale(1)',
  },
});

// Scattered by hand. Each ball has its own size and speed, so no order is visible.
const SCATTER = [
  { left: 2, top: 6, diameter: 22, delay: -0.15, duration: 1.3 },
  { left: 34, top: 32, diameter: 26, delay: -0.95, duration: 1.5 },
  { left: 33, top: 0, diameter: 18, delay: -0.55, duration: 1.1 },
  { left: 0, top: 37, diameter: 18, delay: -1.2, duration: 1.6 },
  { left: 18, top: 20, diameter: 24, delay: -0.7, duration: 1.9 },
  { left: 19, top: 44, diameter: 16, delay: -0.35, duration: 1.2 },
];

function scatter() {
  const grid: Grid = {};
  SCATTER.forEach(({ left, top, diameter, delay, duration }, index) => {
    grid[`> div:nth-of-type(${index + 1})`] = {
      animation: `${ballScaleRandom} ${duration}s ${delay}s infinite ease-out`,
      height: diameter,
      left,
      top,
      width: diameter,
    };
  });
  return grid;
}

export default (color?: string) => ({
  ...scatter(),
  height: size,
  position: 'relative' as 'relative',
  width: size,
  ' > div': {
    ...balls(color),
    ...globalAnimation(),
    margin: 0,
    position: 'absolute' as 'absolute',
  },
});
