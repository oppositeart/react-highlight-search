import type { Meta, StoryObj } from "@storybook/react";
import AccordionExample from "./AccordionExample";

const meta = {
    title: "Example/Accordion Example",
    component: AccordionExample,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {},
} satisfies Meta<typeof AccordionExample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {},
};
