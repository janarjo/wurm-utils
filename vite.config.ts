import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/wurm-utils/',
  plugins: [react()],
  resolve: { alias: { '@map': fileURLToPath(new URL('./src/components/map', import.meta.url)) } },
  test: { environment: 'jsdom', globals: true, setupFiles: './vitest.setup.ts' },
})
