import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from "./checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "UI/Checkbox",
  component: Checkbox,
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    label: "Бизнес и карьера",
    isChecked: false,
    onChange: (checked) => console.log("checked:", checked),
  },
};

export const isChecked: Story = {
  args: {
    label: "Музыка и звук",
    isChecked: true,
  },
};

export const checkedRemoveType: Story = {
  args: {
    label: "Творчество и искусство",
    checkboxType: "remove",
    isChecked: true,
  },
};
