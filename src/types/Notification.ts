export type NotificationStatus = 'new' | 'viewed';

export type NotificationType = 'OFFER' | 'ACCEPTED' | 'DECLINED';

export type NotificatonUser = Pick<User, 'id' | 'gender' | 'name'>;

export interface Notification {
    id: number;
    recipientId: number;
    user: NotificatonUser;
    type: NotificationType;
    date: number;
    status: NotificationStatus;
}
