// Development-only warning. The app's bundler replaces process.env.NODE_ENV,
// so the warning is removed from the app's production build. Without a
// bundler (no process), it warns.
const isDevelopment = () => {
    try {
        return process.env.NODE_ENV !== "production";
    } catch {
        return true;
    }
};

export const warn = (message: string) => {
    if (isDevelopment()) {
        console.warn(`react-highlight-search: ${message}`);
    }
};
