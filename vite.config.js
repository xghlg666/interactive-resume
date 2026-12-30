import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// base: "./" 让资源用相对路径；viteSingleFile 把 JS / CSS 全部内联进 dist/index.html，
// 这样打包结果是一个自包含的单文件：双击能直接打开，GitHub Pages 子路径下也能跑
export default defineConfig({
  base: "./",
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    chunkSizeWarningLimit: 1500,
  },
});
