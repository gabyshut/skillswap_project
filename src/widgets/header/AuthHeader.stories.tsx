import type { Meta, StoryObj } from '@storybook/react';
import { AuthHeader } from './AuthHeader';

const meta: Meta<typeof AuthHeader> = {
  title: 'widgets/AuthHeader',
  component: AuthHeader,
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'text' },
    avatar: { control: 'text' }
  }
};

export default meta;
type Story = StoryObj<typeof AuthHeader>;

export const Default: Story = {
  args: {
    name: 'Иван Иванов',
    avatar: 'src/stories/assets/avatar.png'
  }
};
