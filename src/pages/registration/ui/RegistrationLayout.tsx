import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./RegistrationLayout.module.css";
import { ModalFull } from "../../login/ui/ModalFull";

interface Props {
  title: string;
  left: React.ReactNode;
  right: {
    image: string;
    title: string;
    subtitle: string;
  };
  onClose?: () => void;
}

export const RegistrationLayout: React.FC<{
  title: string;
  left: React.ReactNode;
  right: {
    image: string;
    title: string;
    subtitle: string;
  };
  onClose: () => void;
}> = ({ title, left, right, onClose }: Props) => {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) {
      onClose();
    } else {
      navigate("/catalog");
    }
  };

  return (
    <ModalFull isOpen={isOpen} onClose={handleClose}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            fill="none"
          >
            <rect width="40" height="40" fill="#ABD27A" rx="20"></rect>
            <path
              fill="#fff"
              d="M20 10s.552 5.15 2.7 7.3C24.85 19.447 30 20 30 20s-5.15.552-7.3 2.7C20.553 24.85 20 30 20 30s-.552-5.15-2.7-7.3C15.15 20.553 10 20 10 20s5.15-.552 7.3-2.7C19.447 15.15 20 10 20 10Z"
            ></path>
          </svg>
          <span>SkillSwap</span>
        </div>
        <button className={styles.closeButton} onClick={handleClose}>
          Закрыть <img src="..\assets\icons\cross.svg" alt="" />
        </button>
      </header>

      {/**TODO: сделать шаг 1 2 3 сюда */}
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.content}>
        <div className={styles.left}>{left}</div>

        <div className={styles.right}>
          <img
            className={styles.right__image}
            src={right.image}
            alt="registration1"
          />
          <h3 className={styles.right_title}>{right.title}</h3>
          <p className={styles.right_subtitle}>
            {right.subtitle}
          </p>
        </div>
      </div>
    </ModalFull>
  );
};
