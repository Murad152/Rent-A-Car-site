import styles from "./Main.module.css";
import airport from "../assets/Main/airport2.avif";

function Main() {
  return (
    <section>
    <section className={styles.Main}>
      <section className={styles.LeftSection}>
        <p className={styles.MainParaqraf1}>Why Drive Azerbaijan</p>
        <h2 className={styles.MainTitle}>
          A simpler rental experience, with someone behind it.
        </h2>
        <p className={styles.MainParaqraf2}>
          You're not dealing with an anonymous booking platform. We help confirm
          availability, arrange the right vehicle and stay involved throughout
          your rental.
        </p>
      </section>
      <section className={styles.RightSection}>
        <img src={airport}/>
      </section>
    </section>
    </section>


    
  );
}

export default Main;
