import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * GitHub Pages base path resolution:
 * - For user/org site repo (e.g. DEVizzi/DEVizzi.github.io): base is '/'
 * - For project site repo (e.g. DEVizzi/portfolio): base is '/portfolio/'
 * - Override explicitly via VITE_BASE_PATH if using a custom domain.
 */
function resolveBasePath(): string {
  if (process.env.VITE_BASE_PATH) {
    return process.env.VITE_BASE_PATH;
  }
  const repo = process.env.GITHUB_REPOSITORY;
  if (repo) {
    const [owner, name] = repo.split('/');
    if (name && name.toLowerCase() !== `${owner.toLowerCase()}.github.io`) {
      return `/${name}/`;
    }
  }
  return '/';
}

export default defineConfig({
  base: resolveBasePath(),
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
