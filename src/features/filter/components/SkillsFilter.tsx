import React from 'react';
import styles from './SkillsFilter.module.css';

interface Subcategory {
  id: number;
  name: string;
}

interface Category {
  id: number;
  name: string;
  subcategories: Subcategory[];
}

interface Props {
  skills: Category[];
  expandedCategories: number[];
  onToggleCategory: (id: number) => void;
  onToggleSubcategory: (id: number) => void;
  selectedSubcategories: number[];
}

export const SkillsFilter: React.FC<Props> = ({
  skills,
  expandedCategories,
  onToggleCategory,
  onToggleSubcategory,
  selectedSubcategories
}) => (
  <div className={styles.skills}>
    <span className={styles.title}>Навыки</span>
    {skills.map((cat) => (
      <div key={cat.id} className={styles.category}>
        {/* === Категория === */}
        <label
          className={styles.categoryTitle}
          aria-expanded={expandedCategories.includes(cat.id)}
        >
          <input
            type="checkbox"
            className={styles.hiddenCheckbox}
            onChange={() => onToggleCategory(cat.id)}
            checked={expandedCategories.includes(cat.id)}
          />
          <span className={styles.customCheckbox}></span>
          {cat.name}
        </label>

        {/* === Подкатегории === */}
        {expandedCategories.includes(cat.id) && (
          <div className={styles.subcategories}>
            {cat.subcategories.map((sub) => (
              <label key={sub.id} className={styles.subcategory}>
                <input
                  type="checkbox"
                  className={styles.hiddenCheckbox}
                  checked={selectedSubcategories.includes(sub.id)}
                  onChange={() => onToggleSubcategory(sub.id)}
                />
                <span className={styles.customCheckbox}></span>
                {sub.name}
              </label>
            ))}
          </div>
        )}
      </div>
    ))}
  </div>
);
