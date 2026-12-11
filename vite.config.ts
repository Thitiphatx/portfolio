import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import canvas from 'vite-plugin-json-canvas';

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), canvas()],
  base: "/portfolio/",
  resolve: {
    tsconfigPaths: true,
  },
});
