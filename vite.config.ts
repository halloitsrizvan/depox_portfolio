import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['images/logo.png', 'images/logo-no_bg.png', 'project-1.png', 'project-2.png', 'project-3.png'],
      manifest: {
        name: 'depox studio',
        short_name: 'depox',
        description: 'We design websites that shape how customers feel online. Premium web design and development agency.',
        theme_color: '#FF3B00',
        background_color: '#080808',
        display: 'standalone',
        icons: [
          {
            src: '/images/logo-no_bg.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/images/logo.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/images/logo.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,mp4}'],
        maximumFileSizeToCacheInBytes: 5000000 // 5MB limit for caching
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
