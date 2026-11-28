// Konfigurasi Vite mengatur plugin React dan base URL otomatis dari nama repository GitHub Actions.
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const isUserPagesRepo = repoName?.endsWith('.github.io')

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS === 'true' && repoName && !isUserPagesRepo
    ? `/${repoName}/`
    : '/',
})
