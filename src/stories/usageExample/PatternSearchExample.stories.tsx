import type { Meta, StoryObj } from "@storybook/react";
import { showFiles } from "../showCode";
import PatternSearchExample from "./PatternSearchExample";
import exampleSource from "./PatternSearchExample.tsx?raw";
import searchBarSource from "./SearchBar.tsx?raw";

const meta = {
    title: "Example/RegExp and Accents Example",
    component: PatternSearchExample,
    parameters: {
        layout: "centered",
        ...showFiles({
            "PatternSearchExample.tsx": exampleSource,
            "SearchBar.tsx": searchBarSource,
        }),
    },
    tags: ["autodocs"],
    argTypes: {},
} satisfies Meta<typeof PatternSearchExample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {},
};
