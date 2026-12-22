import type { Meta, StoryObj } from "@storybook/react";
import { showFiles } from "../showCode";
import SettingsTabsExample from "./SettingsTabsExample";
import exampleSource from "./SettingsTabsExample.tsx?raw";
import searchBarSource from "./SearchBar.tsx?raw";

const meta = {
    title: "Example/Settings Tabs Example",
    component: SettingsTabsExample,
    parameters: {
        layout: "centered",
        ...showFiles({
            "SettingsTabsExample.tsx": exampleSource,
            "SearchBar.tsx": searchBarSource,
        }),
    },
    tags: ["autodocs"],
    argTypes: {},
} satisfies Meta<typeof SettingsTabsExample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {},
};
