import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base './' makes the build work on any static host,
// including GitHub Pages project subpaths.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
