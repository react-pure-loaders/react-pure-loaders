import { keyframes } from '@emotion/react';
import { globalAnimation, lines } from '../mixins';
import type { Grid } from '../types';

// Uneven peaks, like the bars of a music equalizer.
const lineScaleParty = keyframes({
  '0%': {
    transform: 'scaley(0.2)',
  },
  '20%': {
    transform: 'scaley(0.9)',
  },
  '35%': {
    transform: 'scaley(0.45)',
  },
  '55%': {
    transform: 'scaley(1)',
  },
  '75%': {
    transform: 'scaley(0.3)',
  },
  '90%': {
    transform: 'scaley(0.65)',
  },
  '100%': {
    transform: 'scaley(0.2)',
  },
});

// No two lines share a speed, so they stay out of step.
const TIMINGS = [
  { delay: -0.4, duration: 1.3 },
  { delay: -1.1, duration: 1.7 },
  { delay: -0.2, duration: 1.1 },
  { delay: -0.9, duration: 1.9 },
  { delay: -0.6, duration: 1.4 },
  { delay: -1.5, duration: 1.6 },
];

function lineScale() {
  const grid: Grid = {};
  TIMINGS.forEach(({ delay, duration }, index) => {
    grid[`> div:nth-of-type(${index + 1})`] = {
      animation: `${lineScaleParty} ${duration}s ${delay}s infinite ease-in-out`,
    };
  });
  return grid;
}

export default (color?: string) => ({
  ...lineScale(),
  ' > div': {
    ...lines(color),
    ...globalAnimation(),
    display: 'inline-block',
    transformOrigin: 'bottom',
  },
});
