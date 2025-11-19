import type { Meta, StoryObj } from '@storybook/react';
import { FiltersPanel } from './filtersPanel.tsx';
import { action } from 'storybook/actions';

const meta: Meta<typeof FiltersPanel> = {
    title: 'UI/FiltersPanel',
    component: FiltersPanel,
};

export default meta;
type Story = StoryObj<typeof FiltersPanel>;

export const Default: Story = {
    args: {
        onChange: action('onFiltersChange'),
    },
};
