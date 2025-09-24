import { Button } from '../../components/Button/Button';
import { DecorativeShapes } from '../../components/DecorativeShapes/DecorativeShapes';
import styles from './Hero.module.css';
import MascotImage from '../../assets/images/mascot-hero.png';

// ИЗМЕНЕНИЕ ЗДЕСЬ: Объявляем, что компонент принимает onDownloadClick
export const Hero = ({ onDownloadClick }: { onDownloadClick: () => void }) => {
  return (
    <section className={styles.hero}>
      <DecorativeShapes />
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <span className={styles.subtitle}>✨ Твой гид по Минску</span>
          <h1 className={styles.title}>FlipDay</h1>
          <p className={styles.description}>
            Исследуй скрытые жемчужины Минска с персональными маршрутами и крутыми ачивками!
          </p>
          <div className={styles.actions}>
            <Button variant="secondary">Смотреть промо</Button>
            <Button variant="primary" withIcon onClick={onDownloadClick}>Скачать бесплатно</Button>
          </div>
        </div>
        
        <div className={styles.imageContainer}>
          <img src={MascotImage} alt="Маскот FlipDay" className={styles.mascot} />
        </div>
      </div>

      <div className={styles.statsWrapper}>
        <div className={styles.statsContainer}>
          <div className={styles.statsPodium}>
            <div className={styles.statsGrid}>
              <div className={`${styles.statCard} ${styles.purpleCard}`}>
                <div className={styles.statValue}>200+</div>
                <div className={styles.statLabel}>Маршрутов</div>
              </div>

              <div className={`${styles.statCard} ${styles.blueCard}`}>
                <div className={styles.statValue}>1K+</div>
                <div className={styles.statLabel}>мест</div>
              </div>

              <div className={`${styles.statCard} ${styles.pinkCard}`}>
                <div className={styles.statValue}>10+</div>
                <div className={styles.statLabel}>Тем для изучения</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};