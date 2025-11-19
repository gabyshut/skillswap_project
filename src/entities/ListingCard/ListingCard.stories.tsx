import type { Meta, StoryObj } from "@storybook/react";
import { ListingCard } from "./ListingCard";

const meta: Meta<typeof ListingCard> = {
  title: "UI/ListingCard",
  component: ListingCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ListingCard>;

export const Default: Story = {
  args: {
    userId: 1,
    avatarUrl: "src/stories/assets/avatar.png",
    name: "Иван Петров",
    location: "Москва",
    age: "29 лет",
    skillCanTeach: [
      {
        id: 7,
        name: "Проектное управление",
        description: "Навыки планирования, контроля и реализации проектов.",
      },
      {
        id: 6,
        name: "Тайм-менеджмент",
        description:
          "Умение эффективно управлять своим временем и приоритетами.",
      },
    ],
    subcategoriesWantToLearn: [
      { id: 9, name: "Английский" },
      { id: 22, name: "Рисование и иллюстрация" },
    ],
  },
};
