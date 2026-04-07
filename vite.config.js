import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // WSL 환경에서 파일 변경을 감지하기 위한 필수 설정
      usePolling: true,
    },
  },
})