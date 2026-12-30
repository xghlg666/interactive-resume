import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" 让打包后的资源用相对路径，GitHub Pages 子路径（/interactive-resume/）下也能直接跑
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    chunkSizeWarningLimit: 1500,
  },
});
