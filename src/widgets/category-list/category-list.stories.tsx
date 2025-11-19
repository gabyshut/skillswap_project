import type { Meta, StoryObj } from '@storybook/react';
import { action } from 'storybook/actions';
import { CategoryList } from './CategoryList.tsx';
import items from '../../../public/db/users.json';

const meta: Meta<typeof CategoryList> = {
    title: 'UI/CategoryList',
    component: CategoryList,
};

export default meta;
type Story = StoryObj<typeof CategoryList>;

export const Default: Story = {
    args: {
        items: items.users as User[],
        name: 'Категории',
        onClick: action('clicked'),
    },
};
