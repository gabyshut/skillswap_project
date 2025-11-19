import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { StatusModal, type StatusModalProps } from './StatusModal';

type Story = StoryObj<typeof StatusModal>;

export default {
    title: 'Components/StatusModal',
    component: StatusModal,
    argTypes: {
        type: {
            control: { type: 'radio' },
            options: ['success', 'info', 'notification'],
        },
        title: { control: 'text' },
        message: { control: 'text' },
        buttonText: { control: 'text' },
        onClose: { action: 'closed' },
        onButtonClick: { action: 'button clicked' },
    },
} as Meta;

const ModalWrapper = (args: StatusModalProps) => {
    const [isOpen, setIsOpen] = useState(true);

    const handleOpen = () => setIsOpen(true);
    const handleClose = () => {
        setIsOpen(false);
        args.onClose?.();
    };

    return (
        <>
            <button onClick={handleOpen} style={{ marginBottom: 16 }}>
                Open Modal
            </button>
            <StatusModal {...args} isOpen={isOpen} onClose={handleClose} />
        </>
    );
};

export const Default: Story = {
    render: args => <ModalWrapper {...args} />,
    args: {
        type: 'success',
    },
};

export const Info: Story = {
    render: args => <ModalWrapper {...args} />,
    args: {
        type: 'info',
    },
};

export const Notification: Story = {
    render: args => <ModalWrapper {...args} />,
    args: {
        type: 'notification',
    },
};
