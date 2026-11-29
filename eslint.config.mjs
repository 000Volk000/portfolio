import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    files: ["domain/**/*.{ts,tsx,mts,js,mjs}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            { name: "fs", message: "Domain must stay free of filesystem I/O (ADR 0002, ADR 0003)." },
            { name: "node:fs", message: "Domain must stay free of filesystem I/O (ADR 0002, ADR 0003)." },
            { name: "fs/promises", message: "Domain must stay free of filesystem I/O (ADR 0002, ADR 0003)." },
            { name: "node:fs/promises", message: "Domain must stay free of filesystem I/O (ADR 0002, ADR 0003)." },
            { name: "path", message: "Domain must stay free of Node path modules (ADR 0002, ADR 0003)." },
            { name: "node:path", message: "Domain must stay free of Node path modules (ADR 0002, ADR 0003)." },
            { name: "react", message: "Domain must stay framework-free (ADR 0002)." },
            { name: "react-dom", message: "Domain must stay framework-free (ADR 0002)." },
            { name: "next", message: "Domain must stay framework-free (ADR 0002)." },
            { name: "tailwindcss", message: "Domain must stay styling-free (ADR 0002)." },
          ],
          patterns: [
            {
              group: [
                "react/*",
                "react-dom/*",
                "next/*",
                "tailwindcss/*",
                "*.css",
                "@/components",
                "@/components/*",
                "@/components/**",
                "@/app",
                "@/app/*",
                "@/app/**",
                "../components/*",
                "../../components/*",
                "../app/*",
                "../../app/*",
                "**/components/**",
                "**/app/**",
              ],
              message:
                "Domain must not import React, Next.js, CSS, UI components, or app routes (ADR 0002).",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["components/ui/**/*.{ts,tsx,mts,js,mjs}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/domain",
                "@/domain/*",
                "@/domain/**",
                "../domain",
                "../domain/*",
                "../../domain",
                "../../domain/*",
                "**/domain",
                "**/domain/**",
              ],
              message: "Brand UI primitives must stay domain-agnostic (ADR 0002).",
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
