import styles from './Adventures.module.css';
import SwirlImage from '../../assets/images/adventure-swirl.png'; 

const AdventureCard = ({ title, text }: { title: string; text: string }) => (
  <div className={styles.card}>
    <h3 className={styles.cardTitle}>{title}</h3>
    <p className={styles.cardText}>{text}</p>
  </div>
);

export const Adventures = () => {
  return (
    // ВОТ ИЗМЕНЕНИЕ: добавлен id="adventures"
    <section id="adventures" className={styles.adventures}>
      <img src={SwirlImage} alt="" className={`${styles.swirl} ${styles.swirl1}`} />
      <img src={SwirlImage} alt="" className={`${styles.swirl} ${styles.swirl2}`} />
      
      <div className="container">
        <h2 className={styles.title}>ВЫБЕРИ ПРИКЛЮЧЕНИЕ</h2>
        <div className={styles.grid}>
          <AdventureCard title="ПЕРСОНАЛЬНЫЕ" text="Искусственный интеллект подстроиться под ваши предпочтения и продолжит лучший маршрут!" />
          <AdventureCard title="БЫСТРЫЕ" text="Без лишних вопросов, предложит маршрут который подойдет именно вам." />
          <AdventureCard title="ИСТОРИЧЕСКИЕ" text="Если есть желание узнать о нашей стране больше, выбираете подходящий вопрос и в путь!" />
          <AdventureCard title="ГАСТРО" text="Для тех, кто хочет покушать, но не хочет долго выбирать." />
        </div>
        <div className={styles.subtextWrapper}>
          <div className={styles.subtext}>
            <p>ИИ понимает твои вкусы и создаёт идеальные маршруты за секунды!</p>
            <p>Каждый путь — это новое открытие</p>
          </div>
        </div>
      </div>
    </section>
  );
};