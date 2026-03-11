import { defineConfig } from "tsup";

export default defineConfig({
  entry: [
    "src/index.ts",
    "src/manager.tsx",
    "src/preview.ts",
    "src/preset.ts",
  ],
  format: ["esm"],
  dts: true,
  splitting: true,
  clean: true,
  target: "node20.19",
  external: ["react", "react-dom", "storybook"],
  esbuildOptions(options) {
    options.conditions = ["module"];
  },
});
