import React from 'react';
import styles from './Rewards.module.css';
import MascotImage from '../../assets/images/mascot-rewards.png';

// Типы для компонентов
type IconType = 'cup' | 'star' | 'bolt' | 'globe' | 'shield' | 'medal' | 'achievements';

interface IconProps {
  type: IconType;
}

interface RewardCardProps {
  level: string;
  title: string;
  subtitle: string;
  iconType: IconType;
  pillClass: string;
  iconClass: string;
  className?: string; // <-- 1. ДОБАВЛЯЕМ СЮДА className
}

// Компонент для иконок (без изменений)
const Icon: React.FC<IconProps> = ({ type }) => {
  // ...код иконок...
  const icons: Record<IconType, React.ReactElement> = {
    cup: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="6" y="8" width="20" height="14" rx="2" stroke="white" strokeWidth="3" fill="none"/>
        <path d="M26 12H28C29.1046 12 30 12.8954 30 14V16C30 17.1046 29.1046 18 28 18H26" stroke="white" strokeWidth="3"/>
        <rect x="13" y="22" width="6" height="4" rx="1" stroke="white" strokeWidth="3" fill="none"/>
        <line x1="9" y1="26" x2="23" y2="26" stroke="white" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
    star: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 2L20.12 10.24L29 11.18L22.5 17.26L24.24 26L16 21.62L7.76 26L9.5 17.26L3 11.18L11.88 10.24L16 2Z" stroke="white" strokeWidth="3" fill="none" strokeLinejoin="round"/>
      </svg>
    ),
    bolt: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M18 2L6 14H12L10 30L22 18H16L18 2Z" stroke="white" strokeWidth="3" fill="none" strokeLinejoin="round"/>
      </svg>
    ),
    globe: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12" stroke="white" strokeWidth="3"/>
        <path d="M8 16H24" stroke="white" strokeWidth="3" strokeLinecap="round"/>
        <path d="M16 4C16 4 20 8.5 20 16S16 28 16 28" stroke="white" strokeWidth="3" strokeLinecap="round"/>
        <path d="M16 4C16 4 12 8.5 12 16S16 28 16 28" stroke="white" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
    shield: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="6" stroke="white" strokeWidth="3" fill="none"/>
        <ellipse cx="16" cy="16" rx="12" ry="4" stroke="white" strokeWidth="3" fill="none"/>
      </svg>
    ),
    medal: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="20" r="8" stroke="white" strokeWidth="3" fill="none"/>
        <circle cx="16" cy="20" r="3" stroke="white" strokeWidth="2" fill="none"/>
        <path d="M8 4L12 16" stroke="white" strokeWidth="3" strokeLinecap="round"/>
        <path d="M24 4L20 16" stroke="white" strokeWidth="3" strokeLinecap="round"/>
        <path d="M6 4H10L12 8H8L6 4Z" stroke="white" strokeWidth="3" fill="none" strokeLinejoin="round"/>
        <path d="M22 4H26L24 8H20L22 4Z" stroke="white" strokeWidth="3" fill="none" strokeLinejoin="round"/>
      </svg>
    ),
    achievements: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L15.09 8.26L22 9L17 13.74L18.18 20.62L12 17.27L5.82 20.62L7 13.74L2 9L8.91 8.26L12 2Z" stroke="#8E82E5" strokeWidth="2" fill="none" strokeLinejoin="round"/>
      </svg>
    )
  };
  return icons[type] || null;
};

// Компонент для одной карточки ачивки
// 2. ДОБАВЛЯЕМ className в параметры
const RewardCard: React.FC<RewardCardProps> = ({ level, title, subtitle, iconType, pillClass, iconClass, className }) => {
  return (
    // 3. ПРИМЕНЯЕМ className к главному div
    <div className={`${styles.rewardCard} ${className || ''}`}>
      <div className={`${styles.pill} ${styles[pillClass]}`}>{level}</div>
      <div className={`${styles.iconWrapper} ${styles[iconClass]}`}>
        <Icon type={iconType} />
      </div>
      <div className={styles.cardContent}>
        <h4 className={styles.cardTitle}>{title}</h4>
        <p className={styles.cardSubtitle}>{subtitle}</p>
      </div>
    </div>
  );
};

export const Rewards = () => {
  return (
    <section id="rewards" className={styles.rewards}>
      <div className={styles.container}>
        <div className={styles.leftColumn}>
          {/* ...левая колонка без изменений... */}
          <h2 className={styles.title}>СОБИРАЙ<br/>НАГРАДЫ</h2>
          <img src={MascotImage} alt="Радостный маскот" className={styles.mascot} />
          
          <div className={styles.progressCard}>
            <h3 className={styles.progressTitle}>Твой прогресс</h3>
            <div className={styles.progressRow}>
              <div className={styles.levelCircle}>86</div>
              <div className={styles.progressInfo}>
                <div className={styles.progressLabel}>Уровень опыта</div>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: '85.7%' }}></div>
                </div>
              </div>
              <span className={styles.xpText}>857/1000 XP</span>
            </div>
            <div className={styles.achievementsRow}>
              <div className={styles.achievementsIcon}>
                <Icon type="achievements" />
              </div>
              <div className={styles.achievementsText}>
                <span className={styles.bold}>12 ачивок получено</span>
                <span>Осталось 8 до следующего уровня</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.rightColumn}>
          <RewardCard 
            level="Лёгкий" 
            iconType="cup" 
            title="НОВИЧОК" 
            subtitle="Первый маршрут"
            pillClass="pillLegkiy"
            iconClass="iconLegkiy"
          />
          <RewardCard 
            level="Средний" 
            iconType="star" 
            title="ЭНЕРДЖАЙЗЕР" 
            subtitle="10 локаций"
            pillClass="pillSredniy" 
            iconClass="iconSredniy"
          />
          <RewardCard 
            level="Сложный" 
            iconType="bolt" 
            title="ИССЛЕДОВАТЕЛЬ" 
            subtitle="5 дней подряд"
            pillClass="pillSlozhnyy"
            iconClass="iconSlozhnyy" 
          />
          <RewardCard 
            level="Эксперт" 
            iconType="globe" 
            title="ЗНАТОК" 
            subtitle="50 фактов"
            pillClass="pillEkspert"
            iconClass="iconEkspert"
          />
          {/* 4. ДОБАВЛЯЕМ КЛАСС ДВУМ ПОСЛЕДНИМ КАРТОЧКАМ */}
          <RewardCard 
            level="Мастер" 
            iconType="shield" 
            title="ЛЕГЕНДА МИНСКА" 
            subtitle="Все районы"
            pillClass="pillMaster"
            iconClass="iconMaster"
            className={styles.hideOnMobile}
          />
          <RewardCard 
            level="Легенда" 
            iconType="medal" 
            title="ЧТО ВАМ РАССКАЗАТЬ" 
            subtitle="Закончил изучение"
            pillClass="pillLegenda"
            iconClass="iconLegenda"
            className={styles.hideOnMobile}
          />
        </div>
      </div>
    </section>
  );
};