import styles from './DecorativeShapes.module.css';

export const DecorativeShapes = () => {
  return (
    <div className={styles.container} aria-hidden="true">
      <div className={`${styles.shape} ${styles.shape1}`}></div>
      <div className={`${styles.shape} ${styles.shape2}`}></div>
      <div className={`${styles.shape} ${styles.shape3}`}></div>
      <div className={`${styles.shape} ${styles.shape4}`}></div>
      <div className={`${styles.shape} ${styles.shape5}`}></div>
      <div className={`${styles.shape} ${styles.shape6}`}></div>
    </div>
  );
};