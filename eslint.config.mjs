import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // El sitio usa <img> en todas las tarjetas y el logo; no lo cambiamos en este PR.
      "@next/next/no-img-element": "off",
    },
  },
]);

export default eslintConfig;
