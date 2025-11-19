import type { Meta, StoryObj } from '@storybook/react';
import Notifications from './Notifications';

const meta: Meta<typeof Notifications> = {
  title: 'Components/Notifications',
  component: Notifications,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;

type Story = StoryObj<typeof Notifications>;

export const Default: Story = {
  render: () => <Notifications />,
};
