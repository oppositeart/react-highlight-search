// Helpers for the "Show code" panels. They use the real source of the
// examples, so the shown code can't get out of date.

const PACKAGE = "react-highlight-search";

// Imports from inside this repo -> one import from the package
const usePackageImports = (source: string) => {
    const names: string[] = [];
    const code = source
        .replace(
            /import \{([^}]*)\} from "(?:\.\.\/)+(?:components|types|hooks\/\w+)";\n/g,
            (_, list: string) => {
                names.push(
                    ...list
                        .split(",")
                        .map(name => name.trim())
                        .filter(Boolean),
                );
                return "";
            },
        )
        .replace(/import "[^"]+\.css";\n/g, "");
    const packageImport = `import {\n${names.map(name => `    ${name},\n`).join("")}} from "${PACKAGE}";\n`;

    // After the React import, which is always the first line
    return code
        .replace("\n", `\n${packageImport}`)
        .replace(/\n{3,}/g, "\n\n")
        .trim();
};

// The files of an example, one after another
export const showFiles = (files: Record<string, string>) => ({
    docs: {
        source: {
            language: "tsx",
            code: Object.entries(files)
                .map(
                    ([name, source]) =>
                        `// ${name}\n${usePackageImports(source)}`,
                )
                .join("\n\n"),
        },
    },
});

export const showCode = (code: string) => ({
    docs: { source: { language: "tsx", code } },
});

// For code that Storybook prints from the rendered story
export const jsx = {
    // Print `ignoreCase={false}` too: by default false is left out
    useBooleanShorthandSyntax: false,
    // Set only for the demo: action loggers and no scrolling on the docs page
    filterProps: (value: unknown, key: string) =>
        value !== undefined &&
        !["onMatchData", "onActiveChange", "scrollToActive"].includes(key),
};

export const shortenTrue = (code: string) => code.replace(/=\{true\}/g, "");

// The printed story, after the source of the components it renders
export const withComponents =
    (source: string, names: string[]) => (code: string) =>
        [
            ...names.map(name => {
                const [declaration] =
                    source.match(
                        new RegExp(`export const ${name} = [\\s\\S]*?\\n[)}];`),
                    ) ?? [];
                if (!declaration) {
                    throw new Error(`${name} is not in the source`);
                }
                return declaration.replace("export ", "");
            }),
            shortenTrue(code),
        ].join("\n\n");
