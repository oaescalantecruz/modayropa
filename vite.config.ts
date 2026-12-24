import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
//import { lingoCompilerPlugin } from "@lingo.dev/compiler/vite"; // import from Lingo.dev

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    // lingoCompilerPlugin
    //lingoCompilerPlugin({
    //sourceRoot: "src",
    //sourceLocale: "es",
    //targetLocales: ["en"],
    //models: "lingo.dev",
    //dev: {
    //usePseudotranslator: false,
    //},
    //}),

    react(),
  ],
  server: {
    host: "0.0.0.0",
    port: 5173,
  },
});
