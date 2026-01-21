import styles from "./Footer.module.css";


function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
            <p className={styles["t-text"]}>Created by</p>
            <img src="/images/logo.svg" alt="logo" className={styles.logo}/>
        </div>

        <div className={styles.bottom}>
            <p className={styles["b-text"]}>Contact us <br />Instagram : @tender_cards <br />Tiktok: @tendercards_</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
