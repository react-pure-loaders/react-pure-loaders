import type { Grid } from '../types';
import { BALL_SIZE, LINE_HEIGHT, LINE_WIDTH, MARGIN, PRIMARY_COLOR } from '../variables';

export const globalBg = (color?: string) => ({
  backgroundColor: color || PRIMARY_COLOR,
});

export const globalAnimation = () => ({ animationFillMode: 'both' });

export const balls = (color?: string) => ({
  borderRadius: '100%',
  height: BALL_SIZE,
  margin: MARGIN,
  width: BALL_SIZE,
  ...globalBg(color),
});

export const lines = (color?: string) => ({
  borderRadius: '2px',
  height: LINE_HEIGHT,
  margin: MARGIN,
  width: LINE_WIDTH,
  ...globalBg(color),
});

// Fixed offsets that look random. Calling Math.random() while rendering would restart the
// animations on every re-render and cause hydration mismatches with server-rendered markup.
const GRID_TIMINGS = [
  { delay: 0.22, duration: 1.28 },
  { delay: -0.06, duration: 0.87 },
  { delay: 0.57, duration: 1.45 },
  { delay: 0.03, duration: 1.12 },
  { delay: 0.71, duration: 0.69 },
  { delay: -0.17, duration: 1.53 },
  { delay: 0.38, duration: 0.94 },
  { delay: 0.64, duration: 1.36 },
  { delay: 0.11, duration: 0.76 },
];

export function ballGrid() {
  const grid: Grid = {};
  GRID_TIMINGS.forEach(({ delay, duration }, i) => {
    grid[` > div:nth-of-type(${i + 1})`] = {
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
    };
  });
  return grid;
}
