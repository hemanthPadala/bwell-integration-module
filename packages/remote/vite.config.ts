import { defineConfig } from 'vite';
import federation from '@module-federation/vite';

export default defineConfig({
  server: {
    port: 5001,
    cors: true,
  },
  plugins: [
    federation({
      name: 'remote',
      filename: 'remoteEntry.js',
      exposes: {
        './CounterWidget': './src/components/counter-widget',
        './InfoCard': './src/components/info-card',
      },
      shared: {
        lit: { singleton: true, requiredVersion: '^3.0.0' },
      },
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
