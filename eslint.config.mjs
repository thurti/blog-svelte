import js from "@eslint/js";
import globals from "globals";
import svelte from "eslint-plugin-svelte";
import compat from "eslint-plugin-compat";

export default [
  { ignores: ["public/**"] },
  js.configs.recommended,
  compat.configs["flat/recommended"],
  ...svelte.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser },
    },
  },
  {
    files: ["rollup.config.mjs", "eslint.config.mjs"],
    languageOptions: { globals: { ...globals.node } },
  },
];
