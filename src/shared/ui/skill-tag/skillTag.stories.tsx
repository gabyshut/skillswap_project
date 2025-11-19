import type { Meta, StoryObj } from "@storybook/react";
import { SkillTag } from "./skillTag";
import { tagColors } from "../../lib/constants/constants.ts";

const meta = {
  title: "Components/SkillTag",
  component: SkillTag,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof SkillTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Business: Story = {
  args: {
    label: "Бизнес и карьера",
    backgroundColor: tagColors[1],
  },
};

export const Art: Story = {
  args: {
    label: "Творчество и искусство",
    backgroundColor: tagColors[4],
  },
};

export const Language: Story = {
  args: {
    label: "Иностранные языки",
    backgroundColor: tagColors[2],
  },
};

export const Education: Story = {
  args: {
    label: "Образование и развитие",
    backgroundColor: tagColors[5],
  },
};

export const Home: Story = {
  args: {
    label: "Дом и уют",
    backgroundColor: tagColors[3],
  },
};

export const Lifestyle: Story = {
  args: {
    label: "Здоровье и лайфстайл",
    backgroundColor: tagColors[6],
  },
};
