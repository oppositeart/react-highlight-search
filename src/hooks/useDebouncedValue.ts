import { useEffect, useState } from "react";

// Returns value after it stayed unchanged for delayMs.
// With immediate (or no delay) the value is returned at once.
export const useDebouncedValue = <T>(
    value: T,
    delayMs: number,
    immediate: boolean,
): T => {
    const [applied, setApplied] = useState(value);
    const now = immediate || !(delayMs > 0);

    useEffect(() => {
        if (now) {
            setApplied(value);
            return undefined;
        }

        const timer = setTimeout(() => setApplied(value), delayMs);

        return () => clearTimeout(timer);
    }, [value, delayMs, now]);

    return now ? value : applied;
};
