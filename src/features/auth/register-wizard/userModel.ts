const CURRENT_KEY = 'currentUser';
const USERS_KEY = 'users';

export const userModel = {
  getCurrent(): User | null {
    try {
      const stored = localStorage.getItem(CURRENT_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      console.error('Ошибка чтения пользователя из localStorage', e);
      return null;
    }
  },

  setCurrent(user: User) {
    try {
      localStorage.setItem(CURRENT_KEY, JSON.stringify(user));
    } catch (e) {
      console.error('Ошибка записи пользователя в localStorage', e);
    }
  },

  clearCurrent() {
    localStorage.removeItem(CURRENT_KEY);
  },

   getAll(): User[] {
    const stored = localStorage.getItem(USERS_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  add(user: User) {
    const users = this.getAll();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  isAuthenticated(): boolean {
    return !!this.getCurrent();
  },
};