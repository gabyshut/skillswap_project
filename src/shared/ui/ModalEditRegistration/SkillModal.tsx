import React, { useState, useEffect } from 'react';
import { Modal } from '../../../shared/ui/modal/Modal';
// import { useSkill } from "../../../features/skillDraft/model/useSkill"; // сохраняем только описание — хук не нужен
import styles from './SkillModal.module.css';
import Button from '../Button/Button';

const EditIcon = () => (
  <img
    src="/assets/skills/edit.png"
    alt="Редактировать"
    width="24"
    height="24"
  />
);

type SkillModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onComplete?: () => void;

  // новое: поднимаем только описание
  onApplyDescription?: (description: string) => void;

  prefill?: {
    title: string;
    description: string;
    category: string;
    subcategory: string;
    imageURL: string[];
  };
};

export const SkillModal: React.FC<SkillModalProps> = ({
  isOpen,
  onClose,
  onComplete,
  onApplyDescription,
  prefill,
}) => {
  // const { saveSkill } = useSkill();
  const [isEditing, setIsEditing] = useState(false);
  const [viewSkill, setViewSkill] = useState<null | {
    title: string;
    description: string;
    category: string;
    subcategory: string;
    imageURL: string[];
  }>(null);

  useEffect(() => {
    if (!isOpen) return;
    setIsEditing(false);

    const v = prefill ?? {
      title: '',
      description: '',
      category: '',
      subcategory: '',
      imageURL: [],
    };
    setViewSkill({
      title: v.title || '',
      description: v.description || '',
      category: v.category || '',
      subcategory: v.subcategory || '',
      imageURL: Array.isArray(v.imageURL) ? v.imageURL : [],
    });
  }, [isOpen, prefill]);

  const handleEditToggle = () => {
    if (!viewSkill) return;

    if (isEditing) {
      // применяем только описание наверх
      onApplyDescription?.(viewSkill.description);
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleCompleteClick = () => {
    if (isEditing) return; // не завершаем, если правки не применены
    onComplete?.();
    onClose();
  };

  if (!isOpen || !viewSkill) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={styles.skillEditModal}>
        <h1>Ваше предложение</h1>
        <p className={styles.subtitle}>
          Пожалуйста, проверьте и подтвердите правильность данных
        </p>

        <div className={styles.skillContent}>
          <div className={styles.skillLeftPart}>
            <h2 className={styles.skillTitle}>{viewSkill.title}</h2>
            <div className={styles.skillCategory}>
              {viewSkill.category} / {viewSkill.subcategory}
            </div>

            <div className={styles.skillDescriptionSection}>
              {isEditing ? (
                <textarea
                  value={viewSkill.description}
                  onChange={(e) =>
                    setViewSkill({ ...viewSkill, description: e.target.value })
                  }
                  className={styles.descriptionTextarea}
                  rows={6}
                  placeholder="Опишите ваш навык..."
                />
              ) : (
                <div className={styles.descriptionText}>
                  {viewSkill.description}
                </div>
              )}

              <div className={styles.modalActions}>
                <Button
                  endIcon={<EditIcon />}
                  text={isEditing ? 'Применить' : 'Редактировать'}
                  onClick={handleEditToggle}
                  color={isEditing ? 'primary' : 'secondary'}
                />

                <Button
                  text="Готово"
                  onClick={handleCompleteClick}
                  color="primary"
                  disabled={isEditing}
                />
              </div>
            </div>
          </div>

          <div className={styles.imagesGrid}>
            {viewSkill.imageURL.slice(0, 4).map((imageUrl, index) => (
              <div
                key={index}
                className={`${styles.imageItem} ${
                  index === 3 && viewSkill.imageURL.length > 4
                    ? styles.lastWithOverlay
                    : ''
                }`}
              >
                <img
                  src={imageUrl}
                  alt={`${viewSkill.title} ${index + 1}`}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                {index === 3 && viewSkill.imageURL.length > 4 && (
                  <div className={styles.imageOverlay}>
                    <span className={styles.imagesCount}>
                      +{viewSkill.imageURL.length - 4}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
