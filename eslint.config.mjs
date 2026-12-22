import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import tailwindcss from "eslint-plugin-tailwindcss";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  { rules: { "@next/next/no-img-element": "off" } },
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { tailwindcss },
    settings: {
      tailwindcss: { cssConfigPath: "./src/styles/globals.css" },
    },
    rules: {
      "tailwindcss/enforces-canonical-classname": "warn",
    },
  },
  {
    files: ["src/{components,config,lib}/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/features/**",
                "@/app/**",
                "**/features/**",
                "**/app/**",
              ],
              message:
                "Shared code must be independent of features and routes. Pass feature data through props.",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    ".agents/skills/**",
    ".next/**",
    "out/**",
    "build/**",
    "playwright-report/**",
    "test-results/**",
    "next-env.d.ts",
  ]),
]);
