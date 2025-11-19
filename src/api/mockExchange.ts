import { LocalStorageDb } from './utilis/db';
import { delay } from './utilis/delay';

const STORAGE_KEY = 'mock_exchanges';

export const ExchangeStatus = {
  DECLINED: 'DECLINED',
  ACCEPTED: 'ACCEPTED',
  PENDING: 'PENDING',
  DONE: 'DONE',
} as const satisfies Record<string, string>;

export type ExchangeStatus =
  (typeof ExchangeStatus)[keyof typeof ExchangeStatus];

export interface ExchangeRequest {
  proposerId: number;
  recipientId: number;
  offerSkillId: number;
  requestSkillId: number;
}

export interface Exchange extends ExchangeRequest {
  id: number;
  status: ExchangeStatus;
  createdAt: number;
}

export interface ExchangeUpdate {
  id: number;
  status?: ExchangeStatus;
  offerSkillId?: number;
  requestSkillId?: number;
}

const localStorageDb = new LocalStorageDb(STORAGE_KEY);

export const mockExchange = {
  async post(exchange: ExchangeRequest): Promise<Exchange> {
    const db = localStorageDb.loadDB<Exchange[]>() || [];
    let id = localStorageDb.loadId();

    const newExchange: Exchange = {
      ...exchange,
      id: id++,
      status: ExchangeStatus.PENDING,
      createdAt: Date.now(),
    };
    db.push(newExchange);
    localStorageDb.saveDB(db);
    localStorageDb.saveId(String(id));
    return delay(newExchange);
  },

  async update(partial: ExchangeUpdate): Promise<Exchange | null> {
    let db = localStorageDb.loadDB<Exchange[]>() || [];

    let updated: Exchange | null = null;
    db = db.map(el => {
      if (el.id === partial.id) {
        updated = { ...el, ...partial };
        return updated;
      }
      return el;
    });
    if (updated) localStorageDb.saveDB(db);
    return delay(updated);
  },

  async getAll(): Promise<readonly Exchange[]> {
    let db = localStorageDb.loadDB<Exchange[]>() || [];

    return delay(db);
  },

  async getById(id: number): Promise<Exchange | null> {
    let db = localStorageDb.loadDB<Exchange[]>() || [];

    const found = db.find(el => el.id === id) ?? null;
    return delay(found);
  },

  async reset(): Promise<void> {
    localStorageDb.saveDB([]);
    localStorageDb.saveId(`1`);

    return delay(undefined);
  },
};
