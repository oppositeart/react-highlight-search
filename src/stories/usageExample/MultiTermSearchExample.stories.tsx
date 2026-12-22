import type { Meta, StoryObj } from "@storybook/react";
import { showCode } from "../showCode";
import MultiTermSearchExample, {
    TERM_COLORS_CSS,
} from "./MultiTermSearchExample";
import { buildCodeSnippet } from "./sampleContent";

const meta = {
    title: "Example/Multi-Term Search Example",
    component: MultiTermSearchExample,
    parameters: {
        layout: "centered",
        ...showCode(
            `${buildCodeSnippet(["Search", "World", "example"])}\n\n/* CSS */\n${TERM_COLORS_CSS}`,
        ),
    },
    tags: ["autodocs"],
    argTypes: {},
} satisfies Meta<typeof MultiTermSearchExample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {},
};
