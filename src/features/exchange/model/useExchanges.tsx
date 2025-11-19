import { useEffect, useState } from 'react';
import { useAuthContext } from '../../../app/providers/auth/authProvider';
import {
  exchangeController,
  type ExchangeControllerResponse,
} from '../../../entities/exchange';

export const useExchanges = () => {
  const { user, loading } = useAuthContext();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [data, setData] = useState<ExchangeControllerResponse[] | null>(null);

  useEffect(() => {
    if (loading) return;

    const fetchExchanges = async () => {
      setIsLoading(true);

      try {
        const exchanges = await exchangeController.getAll();
        setData(exchanges);
      } catch (e) {
        console.error(e);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchExchanges();
  }, [user, loading]);

  return { isLoading, isError, data };
};
