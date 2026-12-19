export default [
  {
    files: ["src/**/*.js"],
    languageOptions: {
      globals: {
        document: "readonly",
        alert: "readonly",
        window: "readonly"
      }
    },
    rules: {
      "no-unused-vars": "error",
      "no-undef": "error",
      "semi": ["error", "always"]
    }
  }
];
