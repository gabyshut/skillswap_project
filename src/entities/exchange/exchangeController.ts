import { mockAuth } from '../../api/mockAuth';
import {
  mockExchange,
  type ExchangeRequest,
  type Exchange,
} from '../../api/mockExchange';
import { mockNotifications } from '../../api/mockNotification';
import { userModel } from '../../features/auth/register-wizard/userModel';

export type ExchangeControllerResponse = Exchange & {
  proposer: User;
  recipient: User;
};

export const exchangeController = {
  /**
   * Get All exchanges
   */

  async getAll(): Promise<ExchangeControllerResponse[]> {
    let exchanges: Exchange[];
    try {
      const result = await mockExchange.getAll();
      exchanges = [...result];
    } catch (error) {
      return Promise.reject('cant get exchanges');
    }
    const users = await mockAuth.readUsers();

    const excWithUserData = exchanges.map(el => {
      return {
        ...el,
        proposer: users[el.proposerId],
        recipient: users[el.recipientId],
      };
    });
    return Promise.resolve(excWithUserData);
  },
  /**
   * Create a new exchange and notify the recipient
   */
  async createExchange(req: ExchangeRequest): Promise<Exchange> {
    let exchange: Exchange;
    try {
      exchange = await mockExchange.post(req);
    } catch (error) {
      return Promise.reject('cant create exchange:');
    }

    const user = userModel.getCurrent();

    if (!user) {
      return Promise.reject('no user found');
    }
    await mockNotifications.post({
      type: 'OFFER',
      user: user,
      recipientId: req.recipientId,
      date: Date.now(),
    });

    return exchange;
  },

  /**
   * Update an exchange (accept/decline) and notify the recipient
   */
  async updateExchange(
    id: number,
    status: 'ACCEPTED' | 'DECLINED' | 'DONE'
  ): Promise<Exchange | null> {
    let updated = null;
    try {
      updated = await mockExchange.update({ id, status });
    } catch (error) {
      throw new Error('cant update exchange');
    }

    if (!updated) {
      throw new Error('cant find exchange');
    }

    const user = mockAuth.getUserById(updated.proposerId);
    if (!user) {
      throw new Error('no user found');
    }

    if (status !== 'DONE') {
      await mockNotifications.post({
        type: status,
        user: user,
        recipientId: updated.recipientId,
        date: Date.now(),
      });
    }

    return updated;
  },
};
