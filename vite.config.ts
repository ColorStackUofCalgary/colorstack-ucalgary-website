import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        VitePWA({
            disable: process.env.VITEST === "true",
            registerType: "autoUpdate",
            includeAssets: ["favicon.ico", "apple-touch-icon-180x180.png"],
            manifest: {
                name: "ColorStack UCalgary",
                short_name: "ColorStack",
                description:
                    "ColorStack at the University of Calgary: a community for Black, Latinx, and Indigenous students in tech.",
                start_url: "/",
                scope: "/",
                display: "standalone",
                background_color: "#FFFFFF",
                theme_color: "#CC0000",
                icons: [
                    { src: "pwa-64x64.png", sizes: "64x64", type: "image/png" },
                    {
                        src: "pwa-192x192.png",
                        sizes: "192x192",
                        type: "image/png",
                    },
                    {
                        src: "pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                    },
                    {
                        src: "maskable-icon-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "maskable",
                    },
                ],
            },
        }),
    ],
    resolve: {
        alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    test: {
        environment: "jsdom",
        globals: true,
        setupFiles: "./src/test/setup.ts",
        include: ["src/**/*.test.{ts,tsx}"],
        coverage: {
            provider: "v8",
            reporter: ["text", "html"],
            include: ["src/**/*.{ts,tsx}"],
            exclude: [
                "src/main.tsx",
                "src/components/ui/**",
                "src/**/*.test.{ts,tsx}",
                "src/test/**",
                "src/vite-env.d.ts",
            ],
        },
    },
});
