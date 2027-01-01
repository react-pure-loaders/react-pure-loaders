import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: 'src/index.ts',
  format: ['esm', 'cjs'],
  platform: 'neutral',
  dts: true,
  // One output file per module, so unused loaders and their keyframes can be tree-shaken.
  unbundle: true,
  // Emotion relies on React context, which is unavailable in React Server Components.
  banner: { js: "'use client';" },
  fixedExtension: false,
});
