import { useEffect, useState } from 'react';
import type { Notification } from '../../../types/Notification';
import { mockNotifications } from '../../../api/mockNotification';
import { useAuthContext } from '../../../app/providers/auth/authProvider';

interface UseNotificationsReturn {
  notifications: Notification[];
  loading: boolean;
  markAsRead: (id: Notification['id']) => void;
  markAllAsRead: () => void;
  clearViewed: () => void;
}

export const useNotifications = (): UseNotificationsReturn => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthContext();

  useEffect(() => {
    if (user === null) return;
    mockNotifications.init(user.id);

    mockNotifications.get().then(data => {
      setNotifications(data);
      setLoading(false);
    });
  }, []);

  const markAsRead = (id: Notification['id']) => {
    mockNotifications.read(id).then(d => setNotifications(d));
  };

  const markAllAsRead = () => {
    mockNotifications.readAll().then(d => setNotifications(d));
  };

  const clearViewed = () => {
    mockNotifications.clearViewed().then(d => setNotifications(d));
  };

  return { notifications, loading, markAsRead, markAllAsRead, clearViewed };
};
