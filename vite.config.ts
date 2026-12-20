import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { cloudflare } from "@cloudflare/vite-plugin";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cloudflare()],
  // @genclass/runtime loads its model in a Web Worker; the code-splitting build needs ES-format workers
  worker: { format: 'es' },
})