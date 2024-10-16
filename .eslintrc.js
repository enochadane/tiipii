module.exports = {
  env: {
    browser: true,
    es2021: true,
  },
  extends: ["next", "next/core-web-vitals", "eslint:recommended"],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  plugins: ["react"],
  rules: {
    "no-var": "error",
    semi: ["warn", "always"],
    "no-unused-vars": "warn",
  },
  settings: {
    react: {
      version: "detect",
    },
  },
};
