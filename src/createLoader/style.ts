import { keyframes } from '@emotion/react';

const pulse = /* @__PURE__ */ keyframes({
  '50%': {
    opacity: 0.4,
  },
});

// Holds the shapes still and fades the whole loader instead. Without their animations the shapes
// fall back to their base styles, which are visible in every loader except BallScaleMultiple: its
// balls start at opacity 0. `!important` beats the loaders' `:nth-of-type()` rules.
export default {
  '@media (prefers-reduced-motion: reduce)': {
    animation: `${pulse} 2s ease-in-out infinite`,
    ' > div': {
      animation: 'none !important',
      opacity: '1 !important',
    },
  },
};
