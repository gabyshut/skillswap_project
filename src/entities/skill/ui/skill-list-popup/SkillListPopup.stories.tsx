import type { Meta, StoryObj } from '@storybook/react';
import SkillListPopup from './SkillListPopup';

const meta = {
  title: 'Components/SkillListPopup',
  component: SkillListPopup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SkillListPopup>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
