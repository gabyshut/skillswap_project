import type { Notification } from '../types/Notification';
import { mockUser } from './mockAuth';
import { LocalStorageDb } from './utilis/db';
import { delay } from './utilis/delay';

const STORAGE_KEY = 'mock_notificatios';

let currentUser: number;

const mockData: Notification[] = [
  {
    id: 1000,
    recipientId: mockUser.id,
    user: { id: 3, name: 'Николай', gender: 'Мужской' },
    type: 'ACCEPTED',
    date: Date.now(),
    status: 'new',
  },
  {
    id: 10001,
    recipientId: mockUser.id,
    user: { id: 4, name: 'Татьяна', gender: 'Женский' },
    type: 'OFFER',
    date: Date.now(),
    status: 'new',
  },
  {
    id: 1111,
    recipientId: mockUser.id,
    user: { id: 4, name: 'Татьяна', gender: 'Женский' },
    type: 'OFFER',
    date: Date.now(),
    status: 'new',
  },
  {
    id: 111111,
    recipientId: mockUser.id,
    user: { id: 5, name: 'Олег', gender: 'Мужской' },
    type: 'OFFER',
    date: Date.now() - 86400000, // вчера
    status: 'viewed',
  },
  {
    id: 1111111,
    recipientId: mockUser.id,
    user: { id: 6, name: 'Игорь', gender: 'Мужской' },
    type: 'ACCEPTED',
    date: new Date(2025, 4, 23).getTime(), //'23 мая',
    status: 'viewed',
  },
];

const localStorageDb = new LocalStorageDb(STORAGE_KEY);

export const mockNotifications = {
  post(n: Omit<Notification, 'status' | 'id'>) {
    const db: Notification[] = localStorageDb.loadDB() || [];
    let id = localStorageDb.loadId();

    const newNotificaton: Notification = { ...n, status: 'new', id: id++ };

    localStorageDb.saveDB([...db, newNotificaton]);
    localStorageDb.saveId(String(id));

    return delay(newNotificaton);
  },
  update(notification: Notification) {
    const db: Notification[] = localStorageDb.loadDB() || [];
    const updated = db.map((n) => {
      if (n.id === notification.id) {
        return { ...n, ...notification };
      }
      return n;
    });

    localStorageDb.saveDB(updated);
    return Promise.resolve(updated);
  },
  // delete(id: string) {}, // TODO
  read(id: Notification['id']): Promise<Notification[]> {
    const db: Notification[] = localStorageDb.loadDB() || [];

    const updated = db.map((n) => {
      if (n.id === id) {
        n.status = 'viewed';
      }
      return n;
    });

    localStorageDb.saveDB(updated);

    return Promise.resolve(updated);
  },
  readAll(): Promise<Notification[]> {
    const db: Notification[] = localStorageDb.loadDB() || [];
    const updated = db.map((n) => {
      if (n.recipientId === currentUser) {
        n.status = 'viewed';
      }
      return n;
    });

    localStorageDb.saveDB(updated);

    return Promise.resolve(
      updated.filter((p) => p.recipientId === currentUser),
    );
  },
  deleteAll() {
    localStorage.removeItem('notifications');
  },
  get(): Promise<Notification[]> {
    if (!currentUser) {
      return Promise.reject('no user');
    }

    const db: Notification[] = localStorageDb.loadDB() || [];

    return Promise.resolve(db.filter((p) => p.recipientId === currentUser));
  },
  clearViewed() {
    if (!currentUser) {
      return Promise.reject('no user');
    }

    const db: Notification[] = localStorageDb.loadDB() || [];

    const updated = db.filter(
      (n) => n.status !== 'viewed' && n.recipientId === currentUser,
    );

    localStorageDb.saveDB(updated);

    return Promise.resolve(updated as Notification[]);
  },

  init(id: number) {
    localStorage.removeItem(STORAGE_KEY);
    currentUser = id;
    localStorageDb.saveDB(mockData);
  },
};
