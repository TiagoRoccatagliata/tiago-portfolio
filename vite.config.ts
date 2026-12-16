import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  preview: {
    allowedHosts: ['roccatagliata.dev', 'www.roccatagliata.dev'],
  },
  build: {
    rollupOptions: {
      input: {
        home: page('./index.html'),
        agrosistemas: page('./work/agrosistemas.html'),
        vetcloud: page('./work/vetcloud.html'),
        coopa: page('./work/coopa.html'),
        clients: page('./work/clients.html'),
        ai: page('./work/ai.html'),
      },
    },
  },
})
