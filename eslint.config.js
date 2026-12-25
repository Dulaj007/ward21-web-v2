import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";

export default defineConfig([
  globalIgnores(["dist", ".server", "src/assets", "src/components", "src/data/english", "src/data/sinhala", "src/firebase", "src/pages", "src/App.jsx", "src/main.jsx"]),
  {
    files: ["**/*.{js,jsx}"],
    extends: [js.configs.recommended, reactHooks.configs.flat.recommended],
    languageOptions: {
      ecmaVersion: "latest",
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true }, sourceType: "module" },
    },
    // This config has no plugin that knows JSX, so names of components look unused
    rules: { "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]", argsIgnorePattern: "^[A-Z_]" }] },
  },
  {
    files: ["src/components/**/*.jsx", "src/sections/**/*.jsx", "src/pages/**/*.jsx"],
    extends: [reactRefresh.configs.vite],
    rules: { "react-refresh/only-export-components": "error" },
  },
  { files: ["scripts/**", "*.config.js"], languageOptions: { globals: globals.node } },
]);
