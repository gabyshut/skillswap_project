import React from 'react';
import styles from './Notifications.module.css';
import NotificationSection from './NotificationSection';
import { useNotifications } from '../../features/notifications/model/useNotifications';

const Notifications: React.FC = () => {
    const { notifications, loading, markAllAsRead, clearViewed } =
        useNotifications();

    if (loading) {
        return <p>Загрузка уведомлений...</p>;
    }

    const newNotifications = notifications.filter(n => n.status === 'new');
    const viewedNotifications = notifications.filter(
        n => n.status === 'viewed'
    );

    return (
        <div className={styles.notifications}>
            {newNotifications.length > 0 && (
                <NotificationSection
                    title='Новые уведомления'
                    buttonLabel='Прочитать все'
                    notifications={newNotifications}
                    variant='new'
                    onButtonClick={markAllAsRead}
                />
            )}

            {viewedNotifications.length > 0 && (
                <NotificationSection
                    title='Просмотренные'
                    buttonLabel='Очистить'
                    notifications={viewedNotifications}
                    variant='viewed'
                    onButtonClick={clearViewed}
                />
            )}

            {notifications.length === 0 && (
                <p className={styles.notificationText}>Нет уведомлений</p>
            )}
        </div>
    );
};

export default Notifications;
