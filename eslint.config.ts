import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
// import css from "@eslint/css";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
  },
  tseslint.configs.recommended,
  // なんか知らないけどcssを有効にするとreactがエラーになる
  // { files: ["**/*.css"], plugins: { css }, language: "css/css", extends: ["css/recommended"] },
  reactHooks.configs.flat.recommended,
  globalIgnores(["postcss.config.cjs"]),
]);
