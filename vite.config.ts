import { defineConfig } from "vite";
import marko from "@marko/run/vite";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";

export default defineConfig({
    plugins: [marko()],
});
