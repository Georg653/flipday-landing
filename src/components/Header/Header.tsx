import { useState, useEffect } from 'react';
import styles from './Header.module.css';
import { Button } from '../Button/Button';

// ИЗМЕНЕНИЕ ЗДЕСЬ: Объявляем, что компонент принимает onDownloadClick
export const Header = ({ onDownloadClick }: { onDownloadClick: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const headerClasses = `${styles.header} ${isScrolled ? styles.scrolled : ''}`;

  return (
    <header className={headerClasses}>
      <div className={`${styles.container} container`}>
        <img src="/logo_norm.png" alt="FlipDay Logo" className={styles.logo} />

        <nav className={styles.navigation}>
          <a href="#adventures" className={styles.navLink}>Приключения</a>
          <a href="#rewards" className={styles.navLink}>Награды</a>
          <a href="#study" className={styles.navLink}>Изучение</a>
          <a href="#problem" className={styles.navLink}>Решение</a>
        </nav>

        {/* Теперь кнопка знает, что делать при клике */}
        <Button variant="header" withIcon onClick={onDownloadClick}>
          Скачать
        </Button>
      </div>
    </header>
  );
};