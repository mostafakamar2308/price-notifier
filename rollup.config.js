import typescript from "@rollup/plugin-typescript";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import copy from "rollup-plugin-copy";
import css from "rollup-plugin-postcss";

export default [
  {
    input: "src/server/index.ts",
    output: {
      dir: "dist",
      format: "es",
      sourcemap: true,
    },
    external: ["express", "path", "fs"],
    plugins: [
      resolve({ preferBuiltins: true }),
      commonjs(),
      typescript({ tsconfig: "./tsconfig.json" }),
      copy({
        targets: [{ src: "src/client/**/*", dest: "dist/assets" }],
      }),
    ],
  },

  {
    input: "src/scripts/index.ts",
    output: {
      file: "dist/my-script.user.js",
      format: "iife",
      sourcemap: false,
    },
    plugins: [
      resolve({ browser: true }),
      commonjs(),
      typescript({ tsconfig: "./tsconfig.json" }),
    ],
  },

  {
    input: "src/widget/index.ts",
    output: {
      file: "dist/assets/price-drop-widget.min.js",
      format: "umd",
      name: "PriceDropWidget",
    },
    plugins: [
      resolve({ browser: true }),
      commonjs(),
      typescript(),
      css({
        inject: false,
        minimize: true,
      }),
    ],
  },
];
