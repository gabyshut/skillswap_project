import React from 'react';
import styles from './StatusModal.module.css';
// import { Icon } from '../icon/Icons.tsx';
import Button from '../../ui/Button/Button.tsx';
import { Modal } from './Modal.tsx';
// import type { IconsName } from '../icon/IconsName.ts';
import UserCircleIcon from '../../../stories/assets/icons/user-circle.svg?react';
import DoneIcon from '../../../stories/assets/icons/user-circle.svg?react';
import NotificationIcon from '../../../stories/assets/icons/notification.svg?react';

export interface StatusModalProps {
    isOpen: boolean;
    onClose: () => void;
    type: 'success' | 'info' | 'notification';
    title?: string;
    message?: string;
    buttonText?: string;
    onButtonClick?: () => void;
}

export const StatusModal: React.FC<StatusModalProps> = ({
    isOpen,
    onClose,
    type = 'success',
    title,
    message,
    buttonText,
    onButtonClick,
}) => {
    const notificationContent = {
        success: {
            icon: NotificationIcon,
            defaultTitle: 'Ваше предложение создано',
            defaultMessage: 'Теперь вы можете предложить обмен',
            defaultButtonText: 'Готово',
        },
        notification: {
            icon: DoneIcon,
            defaultTitle: 'Вы предложили обмен',
            defaultMessage:
                'Теперь дождитесь подтверждения. Вам придет уведомление',
            defaultButtonText: 'Готово',
        },
        info: {
            icon: UserCircleIcon,
            defaultTitle: 'Ваше предложение создано',
            defaultMessage: 'Теперь вы можете предложить обмен',
            defaultButtonText: 'Готово',
        },
    };

    const content = notificationContent[type];

    const handleButtonClick = () => {
        onButtonClick?.();
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className={styles.modalContent}>
                <div className={styles.iconContainer}>
                    <content.icon
                        className={styles.icon}
                        strokeWidth={type === 'notification' ? 1.5 : 0.5}
                        width={24}
                        height={24}
                    />
                </div>

                <div className={styles.content}>
                    <div className={styles.textContent}>
                        <h2 className={styles.title}>
                            {title || content.defaultTitle}
                        </h2>
                        <p className={styles.message}>
                            {message || content.defaultMessage}
                        </p>
                    </div>

                    <Button
                        onClick={handleButtonClick}
                        className={styles.button}
                        color='primary'
                        text={buttonText || content.defaultButtonText}
                    />
                </div>
            </div>
        </Modal>
    );
};
