import { env } from "process";
import commonjs from "@rollup/plugin-commonjs";
import nodeResolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";
import dts from "rollup-plugin-dts";
import peerDepsExternal from "rollup-plugin-peer-deps-external";
import postcss from "rollup-plugin-postcss";

import packageJson from "./package.json";

const devMode = env.NODE_ENV === "development";

// For React Server Components (Next.js). Added after terser, which would
// remove it, and before everything else in the file
const useClient = () => ({
    name: "use-client",
    renderChunk: { order: "post", handler: code => `"use client";${code}` },
});

export default [
    {
        input: "src/index.ts",
        output: [
            {
                file: packageJson.main,
                format: "cjs",
                sourcemap: devMode,
            },
            {
                file: packageJson.module,
                format: "esm",
                sourcemap: devMode,
            },
        ],
        plugins: [
            peerDepsExternal(),
            nodeResolve(),
            commonjs(),
            typescript({
                tsconfig: "./tsconfig.json",
            }),
            terser({
                ecma: 2015,
                mangle: { toplevel: true },
                compress: {
                    module: true,
                    toplevel: true,
                    unsafe_arrows: true,
                    // Keep console.warn: development warnings are guarded
                    // by process.env.NODE_ENV for the app's bundler
                    pure_funcs: devMode
                        ? []
                        : ["console.log", "console.info", "console.debug"],
                    drop_debugger: !devMode,
                },
            }),
            postcss({
                minimize: true,
                // Before the app's styles, so they win
                inject: { insertAt: "top" },
            }),
            useClient(),
        ],
        external: ["react", "react-dom"],
    },
    {
        input: "src/index.ts",
        // The same types twice: TypeScript takes .d.ts for ES modules here
        // ("type": "module") and needs .d.cts for require()
        output: [
            { file: packageJson.types },
            { file: packageJson.exports["."].require.types },
        ],
        plugins: [dts.default()],
        external: [/\.css/],
    },
];
