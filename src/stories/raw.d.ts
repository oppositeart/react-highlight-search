// Vite: the source of a file as text (import code from "./File.tsx?raw")
declare module "*?raw" {
    const source: string;
    export default source;
}
