import React from 'react';
import styles from './GenderFilter.module.css';

interface Props {
  value: 'any' | 'male' | 'female';
  onChange: (value: 'any' | 'male' | 'female') => void;
}

export const GenderFilter: React.FC<Props> = ({ value, onChange }) => (
  <div className={styles.gender}>
    <span className={styles.title}>Пол автора</span>
    <label className={styles.option}>
      <input
        type="radio"
        name="gender"
        checked={value === 'any'}
        onChange={() => onChange('any')}
      />
      Не имеет значения
    </label>
    <label className={styles.option}>
      <input
        type="radio"
        name="gender"
        checked={value === 'male'}
        onChange={() => onChange('male')}
      />
      Мужской
    </label>
    <label className={styles.option}>
      <input
        type="radio"
        name="gender"
        checked={value === 'female'}
        onChange={() => onChange('female')}
      />
      Женский
    </label>
  </div>
);
