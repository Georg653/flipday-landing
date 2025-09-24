import React from 'react';
import styles from './Modal.module.css';

// Иконка "Стрелка Назад"
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

// Правильная иконка Apple
const AppleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
);

// Правильная иконка Google Play
const GooglePlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="m12.954 11.616 2.957-2.957L6.36 3.291c-.633-.342-1.226-.39-1.746-.016l8.34 8.341zm3.461 3.462 3.074-1.729c.6-.336.929-.812.929-1.34 0-.527-.329-1.004-.929-1.34l-3.074-1.729-2.844 2.844 2.844 2.844zm-8.753-4.584L2.91 5.741c-.004.178-.004.357-.004.537v11.446c0 .179.001.357.004.537l4.752-4.753zm8.753-1.514L14.571 7.236 6.36 20.71c.52.375 1.113.326 1.746-.016l9.309-5.368z"/>
  </svg>
);

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Modal = ({ isOpen, onClose }: ModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalContainer}>
        <button className={styles.closeButton} onClick={onClose}>
          <ArrowIcon />
        </button>
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          <h3 className={styles.title}>Выберите платформу</h3>
          <p className={styles.subtitle}>Для какого устройства вы хотите скачать приложение?</p>
          
          <div className={styles.buttonWrapper}>
            <a href="#" className={`${styles.storeButton} ${styles.appStore}`}>
              <AppleIcon />
              <div>
                <span>Загрузите в</span>
                <strong>App Store</strong>
              </div>
            </a>
            <a href="#" className={`${styles.storeButton} ${styles.googlePlay}`}>
              <GooglePlayIcon />
              <div>
                <span>Доступно в</span>
                <strong>Google Play</strong>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};