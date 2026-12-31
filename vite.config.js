import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    // Lab 10: Workbox writes dist/sw.js and the manifest from this config.
    VitePWA({
      registerType: "prompt", // a new version waits for the user's Reload (B4)
      manifest: {
        name: "CampusEats: Mahallah Food Pre-order",
        short_name: "CampusEats",
        description: "Pre-order food from IIUM mahallah cafeterias.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        theme_color: "#00685e",
        background_color: "#f7f8fa",

        icons: [
          {
            src: "/icons/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icons/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          // TODO 1: the maskable icon
          {
            src: "/icons/pwa-512x512-maskable.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
        shortcuts: [
          { name: "My orders", short_name: "Orders", url: "/orders" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,webmanifest}"],
        // Any page URL (/vendor/abc, /orders) opens offline from index.html...
        navigateFallback: "/index.html",
        // ...except /__/auth/ (Firebase Hosting): Google sign-in needs the network.
        navigateFallbackDenylist: [
          /* TODO 2: paths that start with /__/ */
          new RegExp("^/__/"),
        ],
        // Each urlPattern is copied into sw.js as text: write it in full.
        runtimeCaching: [
          {
            // Menu photos: links to other sites, and a photo rarely changes.
            urlPattern: /\.(?:png|jpe?g|webp|gif|svg)(\?.*)?$/i,
            handler: "CacheFirst",
            options: {
              cacheName: "menu-images",
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
              },
              // 0 = an image from another site (an "opaque" response)
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/setupTests.js"],
  },
});
