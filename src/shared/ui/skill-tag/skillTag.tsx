import React, { memo, useState } from 'react';
import styles from './skillTag.module.css';

interface SkillTagProps {
  label: string;
  backgroundColor: string;
}

export const SkillTag: React.FC<SkillTagProps> = memo(
  ({ label, backgroundColor }) => {
    const [isHovered, setIsHovered] = useState(false);

    const shouldAnimate = label.length > 18;

    const handleMouseEnter = () => {
      if (shouldAnimate) setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
    };

    return (
      <span
        className={styles.tag}
        style={{ background: backgroundColor }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <span
          className={`${styles.text} ${
            shouldAnimate && isHovered ? styles.expanded : ''
          }`}
        >
          {label}
        </span>
      </span>
    );
  }
);
