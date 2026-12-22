import type { Meta, StoryObj } from "@storybook/react";
import PatternSearchExample from "./PatternSearchExample";

const meta = {
    title: "Example/RegExp and Accents Example",
    component: PatternSearchExample,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {},
} satisfies Meta<typeof PatternSearchExample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {},
};
