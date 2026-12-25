import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({  }) => ({
  // Only production builds are served from a sub-path; local dev runs at the root.
  // Trailing slash keeps import.meta.env.BASE_URL as "/react/" in a build (see src/environment.tsx)
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
    // Bundle report at dist/stats.html; run `npm run analyze`.
    process.env.ANALYZE ? visualizer({ filename: 'dist/stats.html', gzipSize: true, brotliSize: true }) : null,
  ],
  optimizeDeps: {
    // These Preline builds have no exports (each just registers window.HS*), so the dev pre-bundler
    // turns `import * as x` into a default import that does not exist. Serve them as they are.
    exclude: [
      'preline/plugins/accordion',
      'preline/plugins/dropdown',
      'preline/plugins/overlay',
      'preline/plugins/tabs',
      'preline/plugins/toggle-password',
      'preline/plugins/tooltip',
    ],
  },
}))

