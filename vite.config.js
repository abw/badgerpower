import { defineConfig } from 'vite'
import aliases          from './aliases.js'
import define           from './vite.defs.js'
import react            from '@vitejs/plugin-react'
import svgr             from 'vite-plugin-svgr'
import fs               from 'node:fs'

// These are my locally generated certificates which only work for me.  You can
// create your own using https://github.com/FiloSottile/mkcert otherwise the
// development site falls back to http.
const key   = 'etc/badgerpower.local.wardley.org-key.pem'
const cert  = 'etc/badgerpower.local.wardley.org.pem'
const https = fs.existsSync(key) && fs.existsSync(cert)
  ? {
      key:  fs.readFileSync(key),
      cert: fs.readFileSync(cert),
    }
  : undefined

export default defineConfig({
  resolve: {
    alias: aliases
  },
  plugins: [
    react(),
    svgr(),
  ],
  root: 'web',
  define,
  build: {
    emptyOutDir: true,
    outDir: '../html',
    chunkSizeWarningLimit: 850
  },
  server: {
    host: 'badgerpower.local.wardley.org',
    port: 4011,
    https
  }
})
