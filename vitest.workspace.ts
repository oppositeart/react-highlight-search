import { fileURLToPath } from "node:url";
import { defineWorkspace } from "vitest/config";

const react19 = (name: string) =>
    fileURLToPath(
        new URL(`./test/react19/node_modules/${name}`, import.meta.url),
    );

export default defineWorkspace([
    // The peer dependency floor: React 16.14 with @testing-library/react 12
    {
        extends: "./vitest.config.ts",
        test: {
            name: "react16",
            include: ["src/**/*.test.{ts,tsx}"],
            exclude: ["src/**/*.react19.test.{ts,tsx}", "**/node_modules/**"],
        },
    },
    // React 19 (createRoot, StrictMode double effects), from test/react19
    {
        extends: "./vitest.config.ts",
        test: {
            name: "react19",
            include: ["src/**/*.react19.test.{ts,tsx}"],
        },
        resolve: {
            alias: [
                { find: /^react$/, replacement: react19("react") },
                {
                    find: /^react\/(.*)$/,
                    replacement: react19("react") + "/$1",
                },
                { find: /^react-dom$/, replacement: react19("react-dom") },
                {
                    find: /^react-dom\/(.*)$/,
                    replacement: react19("react-dom") + "/$1",
                },
            ],
        },
    },
]);
