import { defineConfig } from "vite";
export default defineConfig({
  // 相对路径，兼容 GitHub Pages 项目站点子路径（username.github.io/repo/）
  base: "./",
  server: { watch: { ignored: ["**/analysis/**"] } },
  build: { rollupOptions: { output: { manualChunks: { three: ["three"] } } } },
});
