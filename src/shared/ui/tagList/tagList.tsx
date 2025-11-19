import styles from './tagList.module.css';
import { useMemo, type FC } from 'react';
import Button from '../Button/Button.tsx';
import Cross from '../../../public/assets/icons/cross.svg?react';

import { type FiltersState } from '../../hooks/useFilter.tsx';
import skillsData from '../../../public/db/skills.json';
import { findSubcategoryById } from '../../utils/findSubcategoryById.ts';

export const TagList: FC<{
  filters: Partial<FiltersState>;
  onRemove: (key: keyof FiltersState, value: any) => void;
}> = ({ filters, onRemove }) => {
  const items = useMemo(() => {
    const typeItems =
      filters.role !== 'all'
        ? [
            {
              key: 'role',
              label:
                filters.role === 'teach' ? 'Могу научить' : 'Хочу научиться',
              onRemove: () => onRemove('role', 'all'),
            },
          ]
        : [];

    const genderItems = filters.gender
      ? [
          {
            key: 'gender',
            label: filters.gender,
            onRemove: () => onRemove('gender', ''),
          },
        ]
      : [];

    const skillItems = filters.skills?.length
      ? filters.skills
          .map((id) => {
            const skill = findSubcategoryById(skillsData.skills, id);
            return skill
              ? {
                  key: `skill-${id}`,
                  label: skill.name,
                  onRemove: () =>
                    onRemove(
                      'skills',
                      filters.skills?.filter((s) => s !== id)
                    ),
                }
              : null;
          })
          .filter(Boolean)
      : [];

    const locationItems = filters.location?.length
      ? filters.location.map((city) => ({
          key: `location-${city}`,
          label: city,
          onRemove: () =>
            onRemove(
              'location',
              filters.location?.filter((c) => c !== city)
            ),
        }))
      : [];

    const searchItems = filters.searchQuery
      ? [
          {
            key: 'search',
            label: `Поиск: "${filters.searchQuery}"`,
            onRemove: () => onRemove('searchQuery', ''),
          },
        ]
      : [];

    return [
      ...typeItems,
      ...genderItems,
      ...skillItems,
      ...locationItems,
      ...searchItems,
    ] as {
      key: string;
      label: string;
      onRemove: () => void;
    }[];
  }, [filters, onRemove]);

  return (
    <div className={styles['tag-list']}>
      {items.map((item) => (
        <Button
          key={item.key}
          onClick={item.onRemove}
          className={styles['tag-list__btn']}
          text={item.label}
          endIcon={<Cross />}
          color={'tertiary'}
        />
      ))}
    </div>
  );
};
