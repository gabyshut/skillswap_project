import type { ExchangeControllerResponse } from '../exchangeController';
import styles from './ExchangeProfileInfo.module.css';

export const ExchangeProfileInfo = ({
  ex,
}: {
  ex: ExchangeControllerResponse;
}) => {
  return (
    <div className={styles.container}>
      <div>
        <div>
          <h3 className='text-lg'>
            {ex.proposer.name} предложил(а) {ex.recipient.name} обмен
          </h3>
          <p className='text-sm text-gray-500'>
            Offer Skill ID: {ex.offerSkillId} → Request Skill ID:{' '}
            {ex.requestSkillId}
          </p>
        </div>
      </div>
      <div>
        <span>{ex.status}</span>
        <span>{new Date(ex.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
};
