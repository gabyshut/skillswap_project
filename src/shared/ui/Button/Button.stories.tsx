import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';
import ChevronRight from '../../../public/assets/icons/chevron-right.svg?react';

const meta: Meta<typeof Button> = {
    title: 'UI/Button',
    component: Button,
    argTypes: {
        text: { control: 'text' },
        color: {
            control: { type: 'select' },
            options: ['primary', 'secondary , tertiary'],
        },
        onClick: { action: 'clicked' },
    },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
    args: {
        text: 'Primary Outlined',
        color: 'primary',
    },
};

export const PrimaryDisabled: Story = {
    args: {
        text: 'Primary Disabled',
        color: 'primary',
        disabled: true,
    },
};

export const Secondary: Story = {
    args: {
        text: 'Secondary Outlined',
        color: 'secondary',
    },
};

export const SecondaryDisabled: Story = {
    args: {
        text: 'Secondary Disabled',
        color: 'secondary',
        disabled: true,
    },
};

export const Tertiary: Story = {
    args: {
        text: 'Tertiary',
        color: 'tertiary',
        endIcon: <ChevronRight />,
    },
};
