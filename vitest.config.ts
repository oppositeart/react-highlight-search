import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        include: ["src/**/*.test.{ts,tsx}"],
        browser: {
            enabled: true,
            provider: "playwright",
            name: "chromium",
            headless: true,
        },
    },
});
