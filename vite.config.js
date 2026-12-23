import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { localAsk } from './server/local.js'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), localAsk()],
  build: {
    // Same browser support as Vite 4's default. Newer Vite defaults to Safari
    // 16.4+, which would break the responsive CSS on older iPhones.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
  },
})
