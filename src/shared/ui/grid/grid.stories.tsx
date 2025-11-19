import type { Meta, StoryObj } from '@storybook/react';
import { Grid } from './grid';

const meta: Meta<typeof Grid> = {
    title: 'UI/Grid',
    component: Grid,
};

export default meta;

type Story = StoryObj<typeof Grid>;

const styles = {
    border: `solid 1px red`,
    display: `flex`,
    width: '324px',
    height: '368px',
};

export const Basic: Story = {
    args: {
        children: (
            <>
                <div style={styles}>Mock content</div>
                <div style={styles}>Mock content</div>
                <div style={styles}>Mock content</div>
            </>
        ),
    },
};
