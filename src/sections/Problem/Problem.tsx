import React from 'react';
import styles from './Problem.module.css';

import MascotSad from '../../assets/images/mascot-head-sad.png';
import MascotHappy from '../../assets/images/mascot-head-happy.png';

// Иконка "Крестик"
const IconCross: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// Иконка "Галочка"
const IconCheck: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// Компонент для пункта "Было раньше"
const ProblemItem = ({ title, text }: { title: string, text: string }) => (
  <li className={styles.problemItem}>
    <div className={styles.itemText}>
      <span className={styles.itemTitle}>{title}</span>
      <span className={styles.itemSubtitle}>{text}</span>
    </div>
    <div className={styles.iconWrapperCross}>
      <IconCross />
    </div>
  </li>
);

// Компонент для пункта "Наше решение"
const SolutionItem = ({ text }: { text: string }) => (
  <li className={styles.solutionItem}>
    <div className={styles.iconWrapperCheck}>
      <IconCheck />
    </div>
    <span className={styles.solutionText}>{text}</span>
  </li>
);


export const Problem = () => {
  return (
    // ВОТ ИЗМЕНЕНИЕ: добавлен id="problem"
    <section id="problem" className={styles.problem}>
      
      <div className={`container ${styles.container}`}>
        <h2 className={styles.title}>РЕШАЕМ ПРОБЛЕМУ</h2>
        
        <div className={styles.grid}>
          <div className={styles.beforeSection}>
            <h3 className={styles.cardHeader}>Было раньше</h3>
            <div className={styles.cardBefore}>
              <ul className={styles.list}>
                <ProblemItem title="Куда пойти сегодня?" text="Вечные споры с друзьями, которые длились часами" />
                <ProblemItem title="Одни и те же места" text="Зацикленность на знакомых локациях, скука" />
                <ProblemItem title="Потеря времени" text="Часы на планирование вместо реальных приключений" />
              </ul>
            </div>
            <img src={MascotSad} alt="Грустный маскот" className={styles.mascotSad} />
          </div>

          <div className={styles.afterSection}>
            <h3 className={styles.cardHeader}>Наше решение</h3>
            <div className={styles.cardAfter}>
              <ul className={styles.list}>
                <SolutionItem text="ИИ анализирует твои предпочтения" />
                <SolutionItem text="Маршрут за 30 секунд" />
                <SolutionItem text="200+ скрытых жемчужин" />
                <SolutionItem text="Геймификация приключений" />
              </ul>
            </div>
             <img src={MascotHappy} alt="Веселый маскот" className={styles.mascotHappy} />
          </div>
        </div>
      </div>
    </section>
  );
};