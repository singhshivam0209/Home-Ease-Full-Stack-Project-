import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  // ========================================================
  // ⚡ AUTOMATIC PORT DETECTOR & MULTI-APP ENGINE
  // ========================================================
  server: {
    // 🎯 FALSE karne se agar 5173 busy hoga, toh Vite automatically next free port (5174, 5175...) par shift ho jayega bina crash kiye!
    strictPort: false, 
    
    // 🎯 FALSE karne se terminal start hote hi faltu mein VS Code ke andar automatic popup windows khulna band ho jayengi.
    open: false, 
  }
})