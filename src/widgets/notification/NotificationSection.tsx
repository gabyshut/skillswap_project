import React from 'react';
import styles from './Notifications.module.css';
import IdeaIcon from '../../public/assets/icons/hugeicons_idea.svg?react';
import Button from '../../shared/ui/Button/Button';
import type { Notification, NotificationType } from '../../types/Notification';
import { formatDate } from '../../shared/utils/formatDate';

interface NotificationSectionProps {
  title: string;
  buttonLabel: string;
  notifications: Notification[];
  variant?: 'new' | 'viewed';
  onButtonClick?: () => void;
}

const getTextFromGenderAndType = (
  gender: User['gender'],
  type: NotificationType
) => {
  let text = '';
  if (gender === 'Мужской') {
    switch (type) {
      case 'ACCEPTED':
        text = 'принял Ваш';
        break;
      case 'DECLINED':
        text = 'отклонил Ваш';
        break;
      case 'OFFER':
        text = 'предлагает Вам';
        break;
      default:
        console.error('unsupported offer type');
        break;
    }
  }

  if (gender === 'Женский') {
    switch (type) {
      case 'ACCEPTED':
        text = 'приняла Ваш';
        break;
      case 'DECLINED':
        text = 'отклонила Ваш';
        break;
      case 'OFFER':
        text = 'предлагает Вам';
        break;
      default:
        console.error('unsupported offer type', type);
        break;
    }
  }

  return text + ' обмен';
};

const NotificationSection: React.FC<NotificationSectionProps> = ({
  title,
  buttonLabel,
  notifications,
  variant = 'new',
  onButtonClick,
}) => {
  return (
    <section className={styles.notificationsSection}>
      <div className={styles.notificationsHeader}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <button className={styles.linkButton} onClick={onButtonClick}>
          {buttonLabel}
        </button>
      </div>

      {notifications.map(n => (
        <div className={styles.notificationItem} key={n.id}>
          <div key={n.id} className={styles.notificationCard}>
            <div className={styles.notificationIcon}>
              <IdeaIcon />
            </div>
            <div className={styles.notificationContent}>
              <p className={styles.notificationText}>
                {`${n.user.name} ${getTextFromGenderAndType(n.user.gender, n.type)}`}
              </p>
              <p className={styles.notificationSubtext}>
                Перейдите в профиль, чтобы обсудить детали
              </p>
            </div>
            <div className={styles.notificationDate}>{formatDate(n.date)}</div>
          </div>
          {variant === 'new' && (
            <div>
              <Button
                text='Перейти'
                color='primary'
                onClick={() => {
                  alert('TODO naviagate');
                }}
              />
            </div>
          )}
        </div>
      ))}
    </section>
  );
};

export default NotificationSection;
