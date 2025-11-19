import type { Meta, StoryObj } from "@storybook/react";
import { LikeButton } from "./likeButton";

const meta = {
  title: "Components/LikeButton",
  component: LikeButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    userId: 1,
  },
} satisfies Meta<typeof LikeButton>;

export default meta;

export const Default: StoryObj<typeof meta> = {};

export const Active: StoryObj<typeof meta> = {
  args: {
    userId: 1,
  },
  decorators: [
    (Story) => (
      <div>
        <Story />
        <div style={{ marginTop: "10px", fontSize: "12px", color: "#666" }}>
          (Состояние зависит от данных в localStorage)
        </div>
      </div>
    ),
  ],
};
