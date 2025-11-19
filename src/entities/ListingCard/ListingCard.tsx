import styles from './ListingCard.module.css';
import { LikeButton } from '../../shared/ui/like-button/likeButton.tsx';
import { SkillTag } from '../../shared/ui/skill-tag/skillTag.tsx';
import Button from '../../shared/ui/Button/Button.tsx';
import React from 'react';
import { tagColors } from '../../shared/lib/constants/constants.ts';
import { findSkillBySubcategoryId } from '../../shared/utils/findSkillBySubcategoryID.ts';
import skillsData from '../../public/db/skills.json';
import { useNavigate } from 'react-router-dom';
import { routes } from '../../app/providers/router/routers.tsx';

type ListingCardProps = {
  userId: number;
  avatarUrl: string;
  name: string;
  location: string;
  age: string;
  skillCanTeach: Category[];
  subcategoriesWantToLearn: Subcategory[];
  description?: string;
  inSkillPage?: boolean;
  isCurrentUser?: boolean;
  skillId?: number;
};

export const ListingCard: React.FC<ListingCardProps> = ({
  userId,
  avatarUrl,
  name,
  location,
  age,
  skillCanTeach = [],
  subcategoriesWantToLearn = [],
  description = '',
  inSkillPage = false,
}: ListingCardProps) => {
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <LikeButton userId={userId} className={styles.likeButton} />
      <div className={styles.user}>
        <img
          className={styles.userImage}
          src={avatarUrl}
          alt="Аватар пользователя"
        />
        <div className={styles.userDescription}>
          <h3>{name}</h3>
          <p>
            {location}, {age}
          </p>
        </div>
      </div>
      {inSkillPage && description && (
        <p className={styles.description}>{description}</p>
      )}
      <div className={styles.skillsContainer}>
        <div className={styles.skillsBlock}>
          <h4>Может научить:</h4>
          <ul className={styles.skillsList}>
            {skillCanTeach.length <= 2
              ? skillCanTeach.map(({ id, name }) => (
                  <li key={id}>
                    <SkillTag
                      label={name}
                      backgroundColor={
                        tagColors[
                          findSkillBySubcategoryId(skillsData.skills, id)?.id ??
                            id
                        ] || 'var(--tag-plus)'
                      }
                    />
                  </li>
                ))
              : skillCanTeach.slice(0, 2).map(({ id, name }) => (
                  <li key={id}>
                    <SkillTag
                      label={name}
                      backgroundColor={
                        tagColors[
                          findSkillBySubcategoryId(skillsData.skills, id)?.id ??
                            id
                        ] || 'var(--tag-plus)'
                      }
                    />
                  </li>
                ))}
            {skillCanTeach.length > 2 && (
              <li>
                <SkillTag
                  label={`+${skillCanTeach.length - 2}`}
                  backgroundColor={'var(--tag-plus)'}
                />
              </li>
            )}
          </ul>
        </div>
        <div className={styles.skillsBlock}>
          <h4>Хочет научиться:</h4>
          <ul className={styles.skillsList}>
            {subcategoriesWantToLearn.length <= 2
              ? subcategoriesWantToLearn.map(({ name, id }) => (
                  <li key={id}>
                    <SkillTag
                      label={name}
                      backgroundColor={
                        tagColors[
                          findSkillBySubcategoryId(skillsData.skills, id)?.id ??
                            id
                        ] || 'var(--tag-plus)'
                      }
                    />
                  </li>
                ))
              : subcategoriesWantToLearn.slice(0, 2).map(({ name, id }) => (
                  <li key={id}>
                    <SkillTag
                      label={name}
                      backgroundColor={
                        tagColors[
                          findSkillBySubcategoryId(skillsData.skills, id)?.id ??
                            id
                        ] || 'var(--tag-plus)'
                      }
                    />
                  </li>
                ))}
            {subcategoriesWantToLearn.length > 2 && (
              <li>
                <SkillTag
                  label={`+${subcategoriesWantToLearn.length - 2}`}
                  backgroundColor={'var(--tag-plus)'}
                />
              </li>
            )}
          </ul>
        </div>
      </div>
      {!inSkillPage && (
        <>
          <Button
            className={styles.button}
            onClick={() => navigate(routes.users(`${userId}`))}
            text={'Подробнее'}
          />
        </>
      )}
    </div>
  );
};
