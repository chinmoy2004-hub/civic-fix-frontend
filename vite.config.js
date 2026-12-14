 import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
base: process.env.NETLIFY ? '/' : '/civic-fix-frontend/',
plugins: [react(), tailwindcss()],
})
