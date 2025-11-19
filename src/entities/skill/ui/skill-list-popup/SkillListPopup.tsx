import { memo } from 'react';
import styles from './SkillListPopup.module.css';
import skillsData from '../../../../../public/db/skills.json';

import BusinessIcon from '../../../../public/assets/selectList/buisness.svg';
import LanguageIcon from '../../../../public/assets/selectList/languages.svg';
import HomeIcon from '../../../../public/assets/selectList/home.svg';
import ArtIcon from '../../../../public/assets/selectList/creation.svg';
import EducationIcon from '../../../../public/assets/selectList/education.svg';
import HealthIcon from '../../../../public/assets/selectList/health.svg';

const categoryIcons = {
  1: BusinessIcon,
  2: LanguageIcon,
  3: HomeIcon,
  4: ArtIcon,
  5: EducationIcon,
  6: HealthIcon,
};

const SkillListPopup = () => {
  return (
    <div className={styles.list}>
      {skillsData.skills.map(category => {
        const iconSrc =
          categoryIcons[category.id as keyof typeof categoryIcons];

        return (
          <section key={category.id} className={styles.categorySection}>
            <div className={styles.iconContainer}>
              <img src={iconSrc} alt={category.name} className={styles.icon} />
            </div>
            <div className={styles.sectionContent}>
              <h3 className={styles.listHead}>{category.name}</h3>

              <ul className={styles.skillsList}>
                {category.subcategories.map(subcategory => (
                  <li key={subcategory.id} className={styles.skillItem}>
                    {subcategory.name}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default memo(SkillListPopup);
