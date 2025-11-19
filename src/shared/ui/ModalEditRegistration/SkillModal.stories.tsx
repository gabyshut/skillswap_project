import type { Meta, StoryObj } from '@storybook/react';
import { SkillModal } from './SkillModal.tsx';

const meta: Meta<typeof SkillModal> = {
  title: 'Features/SkillModal',
  component: SkillModal,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof SkillModal>;

export const Default: Story = {
  args: {
    isOpen: true,
    onClose: () => console.log('Modal closed'),
    onComplete: () => console.log('Registration completed'),
  },
};
