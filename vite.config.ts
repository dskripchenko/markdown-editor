import { copyFileSync } from 'fs'
import { resolve } from 'path'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    vue(),
    dts({
      tsconfigPath: resolve(import.meta.dirname, 'tsconfig.json'),
      entryRoot: resolve(import.meta.dirname, 'src'),
      include: ['src/**/*.ts', 'src/**/*.vue'],
      exclude: ['src/**/*.spec.ts'],
      bundleTypes: true,
      // The same declarations under `.d.cts`: a `require()` host under node16 reads `.d.ts` as ESM.
      afterBuild: () => copyFileSync(resolve(import.meta.dirname, 'dist/index.d.ts'), resolve(import.meta.dirname, 'dist/index.d.cts')),
    }),
  ],
  build: {
    lib: {
      entry: { index: resolve(import.meta.dirname, 'src/index.ts') },
      formats: ['es', 'cjs'],
      fileName: (format, entryAlias) => `${entryAlias}.${format === 'es' ? 'mjs' : 'cjs'}`,
      cssFileName: 'style',
    },
    rollupOptions: {
      external: ['vue', '@dskripchenko/ui', '@dskripchenko/wysiwyg', /^@dskripchenko\/wysiwyg\//],
    },
    minify: false,
    sourcemap: true,
  },
  test: {
    globals: true,
    environment: 'jsdom',
  },
})
