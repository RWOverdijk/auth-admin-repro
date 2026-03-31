import { defineConfig } from "tsdown";

export default defineConfig({
  dts: {
    tsgo: true,
  },

  entry: ["./src/org/index.ts", "./src/user/index.ts"],
});
