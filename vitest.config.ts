import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    root: './',
    include: ['src/**/*.spec.ts'],
  },
  plugins: [
    // Hỗ trợ emitDecoratorMetadata cho NestJS khi chạy test với Vitest
    swc.vite({
      module: { type: 'es6' },
    }),
  ],
});
