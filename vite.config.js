import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['sportscom-logo.png', 'sportscom-icon-192.png', 'sportscom-icon-512.png'],
      manifest: {
        name: 'IIM Indore Sports',
        short_name: 'IIMI Sports',
        description:
          'The official Sports Committee portal of IIM Indore with events, achievements, facilities, media, and committee information.',
        theme_color: '#0a2472',
        background_color: '#0a2472',
        display: 'standalone',
        orientation: 'portrait',
        start_url: './',
        scope: './',
        icons: [
          {
            src: 'sportscom-icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'sportscom-icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        navigateFallback: 'index.html',
      },
      devOptions: {
        enabled:false,
      }
    }),
  ],
})
