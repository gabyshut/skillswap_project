import type { Meta, StoryObj } from '@storybook/react';
import { Radiogroup } from './radiogroup.tsx';

const meta: Meta<typeof Radiogroup> = {
    title: 'UI/Radiogroup',
    component: Radiogroup,
};

export default meta;

type Story = StoryObj<typeof Radiogroup>;

export const Skills: Story = {
    args: {
        name: 'skills',
        options: [
            { label: 'Всё', value: 'all' },
            { label: 'Хочу научиться', value: 'learn' },
            { label: 'Могу научить', value: 'teach' },
        ],
        selected: 'all',
    },
};

export const Gender: Story = {
    args: {
        name: 'gender',
        options: [
            { label: 'Мужской', value: 'M' },
            { label: 'Женский', value: 'F' },
        ],
        selected: 'M',
        title: 'Пол автора',
    },
};
