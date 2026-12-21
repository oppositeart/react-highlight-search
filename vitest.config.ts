import { defineConfig } from "vitest/config";

// Shared by both projects in vitest.workspace.ts
export default defineConfig({
    test: {
        browser: {
            enabled: true,
            provider: "playwright",
            name: "chromium",
            headless: true,
        },
    },
});
