import { mockAuth } from '../../api/mockAuth';

export const usersController = {
  getUsersMap: () => {
    return mockAuth.readUsers();
  },

  getUserById: (id: number) => {
    return mockAuth.getUserById(id);
  },
};
