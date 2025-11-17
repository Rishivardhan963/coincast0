import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": "off",
      "@typescript-eslint/no-unused-vars": "off",
      // Allow `any` in a few places to keep the repo building while we
      // iteratively add stronger typings. We can tighten this later.
      "@typescript-eslint/no-explicit-any": "off",
      // Some JSX attributes used for three.js or raw DOM may trigger
      // framework-specific lint rules; relax unknown-property checks when
      // the react plugin is present. Removed explicit rule here to avoid
      // "Definition for rule ... was not found" when plugin isn't installed.
    },
  }
);
