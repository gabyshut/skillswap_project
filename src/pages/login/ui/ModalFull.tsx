import React from "react";
import styles from "./Modalfull.module.css";
import ReactDOM from "react-dom";

interface ModalFullProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export const ModalFull: React.FC<ModalFullProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return ReactDOM.createPortal(
    <div className={styles.overlayFull} onClick={handleOverlayClick}>
      <div className={styles.modalFull}>{children}</div>
    </div>,
    document.body
  );
};
