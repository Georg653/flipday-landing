import React from 'react';
import styles from './Study.module.css';
import BgImage1 from '../../assets/images/minsk-bg-1.png';
import BgImage2 from '../../assets/images/minsk-bg-2.png';
import MascotImage from '../../assets/images/mascot-study.png';
import PaintingImage from '../../assets/images/painting-street.png';

// Типы для компонентов
type IconType = 'building' | 'shield' | 'quotes';
interface IconProps { 
  type: IconType; 
}
interface TopicItemProps {
  title: string;
  subtitle: string; 
  iconType: IconType;
}

// Улучшенные иконки
const Icon: React.FC<IconProps> = ({ type }) => {
  const icons: Record<IconType, React.ReactElement> = {
    building: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="1"/>
        <line x1="4" y1="8" x2="20" y2="8"/>
        <line x1="7" y1="12" x2="7" y2="16"/>
        <line x1="12" y1="12" x2="12" y2="16"/>
        <line x1="17" y1="12" x2="17" y2="16"/>
        <path d="M2 20h20"/>
        <path d="M6 4V2h12v2"/>
      </svg>
    ),
    // =========================================================
    // ============== ВОТ ТУТ НОВАЯ, НОРМАЛЬНАЯ ИКОНКА =========
    // =========================================================
    shield: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Открытая книга вместо щита */}
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
      </svg>
    ),
    quotes: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 2v6c0 7 4 8 8 8"/>
        <path d="M14 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 2v6c0 7 4 8 8 8"/>
      </svg>
    ),
  };
  return icons[type] || null;
};

// Компонент элемента списка тем
const TopicItem: React.FC<TopicItemProps> = ({ title, subtitle, iconType }) => (
  <li className={styles.topicItem}>
    <div className={styles.topicIcon}>
      <Icon type={iconType} />
    </div>
    <div className={styles.topicText}>
      <span className={styles.topicTitle}>{title}</span>
      <span className={styles.topicSubtitle}>{subtitle}</span>
    </div>
  </li>
);

// Главный компонент секции
export const Study: React.FC = () => {
  return (
    <section id="study" className={styles.study}>
      <img src={BgImage1} alt="" className={`${styles.bgImage} ${styles.bg1}`} />
      <img src={BgImage2} alt="" className={`${styles.bgImage} ${styles.bg2}`} />

      <div className="container">
        <div className={styles.book}>
          {/* Левая страница */}
          <div className={`${styles.page} ${styles.leftPage}`}>
            <h3 className={styles.pageHeader}>История Минска</h3>
            <ul className={styles.topicList}>
              <TopicItem 
                iconType="building" 
                title="Основание города" 
                subtitle="1067 год за 5 мин чтения" 
              />
              <TopicItem 
                iconType="shield" // <-- Тип иконки не меняем, меняется сама картинка
                title="Белорусский язык" 
                subtitle="Самые необычные белорусские слова" 
              />
              <TopicItem 
                iconType="quotes" 
                title="Культура и традиции" 
                subtitle="Народные обычаи и праздники" 
              />
            </ul>
            <img src={PaintingImage} alt="Улица Минска" className={styles.painting} />
            <div className={styles.pageNumber}>73</div>
          </div>

          {/* Правая страница */}
          <div className={`${styles.page} ${styles.rightPage}`}>
            <h2 className={styles.pageTitle}>ИЗУЧАЙ<br/>МИНСК</h2>
            <p className={styles.pageText}>
              Погружайся в историю столицы, изучай архитектуру и открывай культурные секреты Беларуси
            </p>
            <img src={MascotImage} alt="Маскот изучает" className={styles.rightMascot} />
            <div className={styles.pageNumber}>74</div>
          </div>
        </div>
      </div>
    </section>
  );
};