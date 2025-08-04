import styles from './CircleLoader.module.scss'; 

export const CircleLoader:React.FC = () => (
  <div className="loader">
    <div className={styles.loader__spinner}></div>
    <div className={styles.loader__text}>Загрузка...</div>
  </div>
);


