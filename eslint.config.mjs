import eslintPluginJs from "@eslint/js";
import globals from "globals";

export default [
  eslintPluginJs.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021,
      },
    },
    rules: {
    "no-unused-vars": "off",
    },
  },
];
