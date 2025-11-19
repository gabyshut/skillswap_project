import { ListingCard } from '../../entities/ListingCard/ListingCard';
import ExchangeButton from '../../features/exchange/model/ui/ExchangeButton';
import styles from './SkillsPageUI.module.css';

type SkillPageUIProps = {
  skillId: string | number;
  fromUserId?: number;
  mainUser: User;
  similarUsers: User[];
  isCurrentUser?: boolean;
  onProposeExchange?: (skillId: number, ownerId: number) => void;
  onEdit?: (skillId: number) => void;
};

export default function SkillsPageUI({
  skillId,
  mainUser,
  fromUserId,
  similarUsers = [],
  isCurrentUser = false,
}: SkillPageUIProps) {
  return (
    <div className={styles.skillPage}>
      <div className={styles.topSection}>
        <ListingCard {...mainUser} userId={mainUser.id} inSkillPage={true} />

        <div className={styles.skill}>
          <div className={styles.skillButtons}>
            <button className={`${styles.skillButton} ${styles.likeButton}`}>
              Like
            </button>
            <button className={`${styles.skillButton} ${styles.shareButton}`}>
              Share
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='18'
                height='20'
                fill='none'
              >
                <path
                  stroke='#253017'
                  stroke-linejoin='round'
                  stroke-width='1.5'
                  d='M14.25 5.75a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm-11 6.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z'
                />
                <path
                  stroke='#253017'
                  stroke-linecap='round'
                  stroke-linejoin='round'
                  stroke-width='1.5'
                  d='M11.75 4.537 5.42 8.372m0 2.66 6.67 3.941'
                />
                <path
                  stroke='#253017'
                  stroke-linejoin='round'
                  stroke-width='1.5'
                  d='M14.25 13.75a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z'
                />
              </svg>
            </button>
            <button className={`${styles.skillButton} ${styles.otherButton}`}>
              Other
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                fill='none'
              >
                <path
                  fill='#253017'
                  d='M12.79 20H7.21C2.157 20 0 17.842 0 12.79V7.21C0 2.157 2.158 0 7.21 0h5.58C17.843 0 20 2.158 20 7.21v5.58c0 5.052-2.158 7.21-7.21 7.21ZM7.21 1.395c-4.29 0-5.815 1.526-5.815 5.814v5.582c0 4.288 1.526 5.814 5.814 5.814h5.582c4.288 0 5.814-1.526 5.814-5.814V7.209c0-4.288-1.526-5.814-5.814-5.814H7.209Z'
                />
                <path
                  fill='#253017'
                  d='M10 10.93a.927.927 0 0 1-.93-.93c0-.511.419-.93.93-.93.512 0 .93.419.93.93 0 .512-.409.93-.93.93ZM13.721 10.93a.927.927 0 0 1-.93-.93c0-.511.419-.93.93-.93.512 0 .93.419.93.93 0 .512-.409.93-.93.93ZM6.28 10.93a.927.927 0 0 1-.93-.93c0-.511.418-.93.93-.93.511 0 .93.419.93.93 0 .512-.41.93-.93.93Z'
                />
              </svg>
            </button>
          </div>
          <div className={styles.skillBlock}>
            {/**TODO: вставить верстку навыка */}
            <h2 className={styles.skillTitle}>Навык #{skillId}</h2>
            <p>{mainUser.skillCanTeach[0].name}</p>
            <p>{mainUser.skillCanTeach[0].description}</p>

            {isCurrentUser ? (
              <div className={styles.editBlock}>
                <button className={styles.editButton}>
                  Редактировать навык
                </button>
              </div>
            ) : (
              <ExchangeButton
                toUserId={mainUser.id}
                skillId={Number(skillId)}
                fromUserId={fromUserId}
              />
            )}
          </div>
        </div>
      </div>

      <div className={styles.bottomSection}>
        <h2 className={styles.sectionTitle}>Похожие предложения</h2>

        <div className={styles.recommendedSkills}>
          {similarUsers.slice(0, 4).map((u, i) => (
            <ListingCard key={i} {...u} userId={u.id} inSkillPage={false} />
          ))}
        </div>
      </div>
    </div>
  );
}
