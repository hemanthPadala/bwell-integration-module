import { defineConfig } from 'vite';
import federation from '@module-federation/vite';

export default defineConfig({
  server: {
    port: 5000,
  },
  plugins: [
    federation({
      name: 'host',
      remotes: {
        remote: 'remote@http://localhost:5001/remoteEntry.js',
      },
      shared: {
        lit: { singleton: true, requiredVersion: '^3.0.0' },
      },
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
  },
});
