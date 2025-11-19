import type { Meta, StoryObj } from "@storybook/react";
import { CategoryGrid } from "./CategoryGrid";

const meta: Meta<typeof CategoryGrid> = {
  title: "UI/CategoryGrid",
  component: CategoryGrid,
};

export default meta;

type Story = StoryObj<typeof CategoryGrid>;

const styles = {
  border: `solid 1px red`,
  display: `flex`,
  width: "324px",
  height: "368px",
};

export const Basic: Story = {
  args: {
    name: "Рекомендуем",
    children: (
      <>
        <div style={styles}>Mock content</div>
        <div style={styles}>Mock content</div>
        <div style={styles}>Mock content</div>
      </>
    ),
    button: <button>Смотреть всё</button>,
  },
};
