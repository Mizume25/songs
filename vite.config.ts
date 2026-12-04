import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { spawn, type ChildProcess } from 'node:child_process'

/**
 * Arranca el servidor Express (server.js) junto con `npm run dev`
 * y lo cierra cuando se detiene Vite.
 */
function expressServer(): Plugin {
  let child: ChildProcess | undefined

  const stop = () => {
    child?.kill()
    child = undefined
  }

  return {
    name: 'express-server',
    apply: 'serve',
    configureServer(server) {
      if (child) return
      child = spawn(process.execPath, ['--watch', 'server.js'], { stdio: 'inherit' })
      server.httpServer?.on('close', stop)
      process.on('exit', stop)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), expressServer()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
