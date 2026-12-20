import { defineConfig } from "vite";
import { createInstrumenter } from "istanbul-lib-instrument";
export default defineConfig(({ mode }) => ({
  base: "./",
  optimizeDeps: { entries: ["index.html"] },
  build: { rollupOptions: { output: { inlineDynamicImports: true } } },
  plugins:
    mode === "e2e"
      ? [
          {
            name: "cobertura-istanbul",
            enforce: "pre",
            transform(code, id) {
              if (
                !/\/src\/[^/]+\.jsx?$/.test(id) ||
                id.includes("node_modules")
              )
                return;
              return {
                code: createInstrumenter({
                  esModules: true,
                  parserPlugins: ["jsx"],
                  compact: false,
                }).instrumentSync(code, id),
                map: null,
              };
            },
          },
        ]
      : [],
}));
