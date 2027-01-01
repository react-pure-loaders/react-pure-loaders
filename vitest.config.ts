import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    snapshotSerializers: ['@emotion/jest/serializer'],
  },
});
