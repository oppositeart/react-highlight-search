import type { Meta, StoryObj } from "@storybook/react";
import SettingsTabsExample from "./SettingsTabsExample";

const meta = {
    title: "Example/Settings Tabs Example",
    component: SettingsTabsExample,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {},
} satisfies Meta<typeof SettingsTabsExample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {},
};
