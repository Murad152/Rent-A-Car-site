import styles from "./Hero.module.css";
import backgroundpp from "../assets/Hero/hero-desktop.avif";
import { FaWhatsapp } from "react-icons/fa6";

function Hero() {
  return (
    <section className={styles.HeroBackgorund}>
      <section className={styles.HeroImg}>
        <img src={backgroundpp} />
        <div className={styles.backgroundimg}></div>
        <div className={styles['dark-overlay']}></div>
      </section>
      <section className={styles.HeroWrites}>
        <p className={styles.HeroAbout}>Drive Azerbaijan</p>
        <h1 className={styles.HeroTitle}>Rent a Car in Azerbaijan</h1>
        <p className={styles.HeroParaqraf}>
          Reliable cars, simple booking and personal support for exploring
          Azerbaijan.
        </p>
        <div className={styles.HeroButtons}>
        <button className={styles.CarsButton}>Explore Cars</button>
        <button className={styles.HeroCallBtn}><FaWhatsapp/> Check Availability on WhatsApp</button>
        </div>
      </section>
    </section>
  );
}

export default Hero;
