import type { Meta, StoryObj } from "@storybook/react";
import { showFiles } from "../showCode";
import AccordionExample from "./AccordionExample";
import exampleSource from "./AccordionExample.tsx?raw";
import searchBarSource from "./SearchBar.tsx?raw";

const meta = {
    title: "Example/Accordion Example",
    component: AccordionExample,
    parameters: {
        layout: "centered",
        ...showFiles({
            "AccordionExample.tsx": exampleSource,
            "SearchBar.tsx": searchBarSource,
        }),
    },
    tags: ["autodocs"],
    argTypes: {},
} satisfies Meta<typeof AccordionExample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {},
};
