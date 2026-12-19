import js from "@eslint/js";
export default [
  js.configs.recommended,
  {
    languageOptions: {
      globals: { console: "readonly", URL: "readonly", Buffer: "readonly" },
    },
  },
];
