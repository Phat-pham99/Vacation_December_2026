import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Vacation_December_2026/",
  build: {
    rollupOptions: {
      output: { manualChunks: { validation: ["zod"] } },
    },
  },
});
