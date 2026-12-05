import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.cwd()

function htmlEntries(dir: string, acc: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist' || name.startsWith('.')) continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) htmlEntries(full, acc)
    else if (name.endsWith('.html')) acc.push(relative(root, full))
  }
  return acc
}

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: htmlEntries(root),
    },
  },
  server: { port: 5173, host: '127.0.0.1' },
  preview: { port: 4173, host: '127.0.0.1' },
})
