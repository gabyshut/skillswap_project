import { exchangeController } from '../../../entities/exchange';
import { mockExchange } from '../../../api/mockExchange';
import type { ExchangeRequest } from '../../../api/mockExchange';
import { useState } from 'react';
import { useAuthContext } from '../../../app/providers/auth/authProvider';

export const useExchangeRequest = () => {
  const { user, error: authError } = useAuthContext();
  const [error, setError] = useState<string | null>(null);

  // Проверка существующих заявок
  const checkDuplicateRequest = (
    fromUserId: number,
    toUserId: number,
    skillId: number
  ): Promise<boolean> => {
    return mockExchange
      .getAll()
      .then(exchanges =>
        exchanges.some(
          e =>
            e.proposerId === fromUserId &&
            e.recipientId === toUserId &&
            e.requestSkillId === skillId &&
            e.status === 'PENDING'
        )
      );
  };

  const createExchangeRequest = async (toUserId: number, skillId: number) => {
    if (!user) {
      return Promise.reject('Пользователь не авторизован');
    }

    try {
      setError(null);

      // Проверка дубликатов
      const isDuplicate = await checkDuplicateRequest(
        user.id,
        toUserId,
        skillId
      );

      if (isDuplicate) {
        return Promise.reject('Такая заявка уже существует');
      }

      // Создание заявки
      const exchangeRequest: ExchangeRequest = {
        proposerId: user.id,
        recipientId: toUserId,
        requestSkillId: skillId,
        offerSkillId: user.skillCanTeach[0].id,
      };
      await exchangeController.createExchange(exchangeRequest);

      return Promise.resolve(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : authError || 'Произошла ошибка при создании заявки'
      );
      return Promise.resolve(false);
    }
  };

  return { createExchangeRequest, checkDuplicateRequest, error };
};
