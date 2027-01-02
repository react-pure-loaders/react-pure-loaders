import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  outDir: 'build',
  dts: true,
  platform: 'neutral',
  fixedExtension: false,
  // Emotion needs React context, which React Server Components do not have.
  banner: { js: "'use client';" },
  // A leftover `@jsx` comment makes Next.js webpack builds fail on the published files.
  outputOptions: { comments: { jsdoc: false } },
});
