// "a  b " -> ["a", "b"]
export const splitClassNames = (value: string) =>
    value.split(/\s+/).filter(Boolean);
