import styles from './Mission.module.css';
import WaveDivider from '../../assets/images/wave-divider-blue.png';

// ===================================================================
// ================== ВОТ ЗДЕСЬ ПРАВИЛЬНЫЕ ИКОНКИ ===================
// ===================================================================
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z" />
  </svg>
);

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M9.78,18.65L10.26,14.21L18.73,7.45C19.29,7.03 18.78,6.92 18.26,7.2L8.74,13.18L4.81,11.91C3.85,11.61 3.84,10.95 4.96,10.53L20.16,4.22C21.04,3.87 21.8,4.35 21.5,5.43L18.62,19.62C18.35,20.84 17.5,21.08 16.8,20.55L12.55,17.48L10.35,19.6C10.05,19.9 9.85,20.1 9.5,20.1C9.05,20.1 8.95,19.85 9.1,19.4L9.78,18.65Z" />
  </svg>
);

const TiktokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.6,5.82s.51.5 0,0A4.278,4.278,0,0,0,15.54,3h-3.09V12.4a2.592,2.592,0,0,1-2.59,2.5c-1.42,0-2.6-1.16-2.6-2.6s1.18-2.6,2.6-2.6a2.5,2.5,0,0,1,.67.08V6.15a5.44,5.44,0,0,0-.67-.04A5.8,5.8,0,0,0,4,12.4a5.8,5.8,0,0,0,5.86,5.8A5.8,5.8,0,0,0,15.72,12.4V8.77a7.72,7.72,0,0,0,4.28,1.25V6.94a4.52,4.52,0,0,1-3.4-1.12Z" />
  </svg>
);
// ===================================================================

export const Mission = ({ onDownloadClick }: { onDownloadClick: () => void }) => {
  return (
    <section className={styles.mission1}>
      <div className={styles.content1}>
        <h2 className={styles.mainTitle1}>FlipDay</h2>
        <p className={styles.subtitle1}>Открывай Минск заново каждый день!</p>

        <div className={styles.missionCard1}>
          <h3 className={styles.cardTitle1}>Наша миссия — влюбить тебя в Минск заново!</h3>
          <p className={styles.cardText1}>
            Мы верим, что каждый уголок нашего города имеет свою историю, и хотим поделиться этими историями с тобой через технологии и креатив.
          </p>
          <button className={styles.downloadButton1} onClick={onDownloadClick}>
            <span>Скачать бесплатно</span>
            <span className={styles.iconSymbol1}>↓</span>
          </button>
        </div>

        <div className={styles.socialIcons1}>
          <a href="https://www.instagram.com/flipday.by" className={styles.socialIcon1}>
            <InstagramIcon />
          </a>
          <a href="https://t.me/Flip_Day" className={styles.socialIcon1}>
            <TelegramIcon />
          </a>
          <a href="https://www.tiktok.com/@fllipday" className={styles.socialIcon1}>
            <TiktokIcon />
          </a>
        </div>
      </div>
      <img src={WaveDivider} alt="" className={styles.wave1} />
    </section>
  );
};