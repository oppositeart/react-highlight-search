import type { Meta, StoryObj } from "@storybook/react";
import { showCode } from "../showCode";
import ExampleWithSearch from "./ExampleWithSearch";
import { buildCodeSnippet } from "./sampleContent";

const meta = {
    title: "Example/Deep Search Example",
    component: ExampleWithSearch,
    parameters: {
        layout: "centered",
        ...showCode(buildCodeSnippet("Search Me")),
    },
    tags: ["autodocs"],
    argTypes: {},
} satisfies Meta<typeof ExampleWithSearch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {},
};
