import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ["icons", "screenshots"],
      workbox: {
        navigateFallback: '/index.html',
        globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg}'], 
      },
      manifest: {
        name: "Reloj en una PWA",
        short_name: "Reloj",
        description: "Reloj hecho en React + TailwindCSS en un proyecto PWA",
        start_url: "/",
        background_color: "#04040e",
        theme_color: "#04040e",
        categories: ["utilities"],
        dir: "ltr",
        display: "standalone",
        lang: "es-MX",
        screenshots: [
          {
            src: "/screenshots/screenshot347x716.png",
            sizes: "347x716",
            type: "image/png",
            form_factor: "narrow",
          },
          {
            src: "/screenshots/screenshot1802x829.png",
            sizes: "1802x829",
            type: "image/png",
            form_factor: "wide",
          },
        ],
        icons: [
          {
            src: "icons/Android/drawable-xxxhdpi/icon.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "maskable"
          },
          {
            src: "/icons/Android/drawable-hdpi/icon.png",
            sizes: "72x72",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/icons/Android/drawable-mdpi/icon.png",
            sizes: "48x48",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/icons/Android/drawable-xhdpi/icon.png",
            sizes: "96x96",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/icons/Android/drawable-xxhdpi/icon.png",
            sizes: "144x144",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/icons/Android/drawable-xxxhdpi/icon.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/icons/iOS/icon-120.png",
            sizes: "120x120",
            type: "image/png",
            purpose: "any"
          }
        ],
      },
    }),
  ],
})
