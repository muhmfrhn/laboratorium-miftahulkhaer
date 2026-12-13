import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    // Dengarkan semua interface agar bisa diakses lewat domain lokal.
    host: true,
    // Izinkan Host header domain custom (Vite menolak host tak dikenal).
    allowedHosts: ['lab.smkmiftahulkhaer.my.id'],
    port: 80,
    strictPort: true,
  },
})
