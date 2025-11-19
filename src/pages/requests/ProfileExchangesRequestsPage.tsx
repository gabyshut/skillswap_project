import { ExchangeProfileInfo } from '../../entities/exchange/ui/ExchangeProfileInfo';
import { useExchanges } from '../../features/exchange/model/useExchanges';
import styles from './ProfileExchangesRequestsPage.module.css';

export const ProfileExchangesRequestsPage = () => {
  const { data, isLoading } = useExchanges();

  if (isLoading || !data) {
    return null; // TODO: Add loader
  }

  return (
    <div className={styles.container}>
      {data.map(ex => (
        <ExchangeProfileInfo key={ex.id} ex={ex} />
      ))}
    </div>
  );
};
