import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import os from 'os'
import path from 'path'

const cacheDir = path.join(os.tmpdir(), 'vite-decision-log')

export default defineConfig({
  plugins: [react()],
  cacheDir,
  base: './',
})
