import type { Meta, StoryObj } from "@storybook/react";
import { SearchInput } from "./search-input.tsx";

const meta: Meta<typeof SearchInput> = {
  title: "UI/SearchInput",
  component: SearchInput,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: "",
  },
};

export const withValue: Story = {
  args: {
    value: "Игра на барабанах",
  },
};
