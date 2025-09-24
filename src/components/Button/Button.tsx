import styles from './Button.module.css';
// БЫЛО: import DownloadIcon from '../../assets/icons/download-icon.svg?react';
// СТАЛО: Убираем этот импорт, он нам больше не нужен

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'header';
  withIcon?: boolean;
};

export const Button = ({ children, onClick, variant = 'primary', withIcon = false }: ButtonProps) => {
  const buttonClass = `${styles.button} ${styles[variant]}`;

  return (
    <button className={buttonClass} onClick={onClick}>
      {children}
      {/* БЫЛО: {withIcon && <DownloadIcon className={styles.icon} />} */}
      {/* СТАЛО: Вставляем простую стрелочку-символ */}
      {withIcon && <span className={styles.iconSymbol}>↓</span>}
    </button>
  );
};