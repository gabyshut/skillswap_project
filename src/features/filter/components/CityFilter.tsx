import React from 'react';
import styles from './CityFilter.module.css';

interface Props {
  cities: string[];
  expanded: boolean;
  selected: string;
  onToggleExpand: () => void;
  onSelectCity: (city: string) => void;
}

export const CityFilter: React.FC<Props> = ({
  cities,
  expanded,
  selected,
  onToggleExpand,
  onSelectCity
}) => (
  <div className={styles.city}>
    <span className={styles.title}>Город</span>
    <div className={styles.list}>
      {(expanded ? cities : cities.slice(0, 3)).map(city => (
        <label key={city} className={styles.option}>
          <input
            type="checkbox"
            checked={selected === city}
            onChange={() => onSelectCity(selected === city ? '' : city)}
          />
          {city}
        </label>
      ))}
    </div>
    <button className={styles.toggle} onClick={onToggleExpand}>
      {expanded ? 'Свернуть' : 'Все города'}
    </button>
  </div>
);
