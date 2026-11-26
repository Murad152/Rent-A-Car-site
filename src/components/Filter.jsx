import styles from "./Filter.module.css";
import { FiCalendar } from "react-icons/fi";
import { IoChevronDownOutline } from "react-icons/io5";

function Filter() {
  return (
    <section className={styles.Filter} >
      <section className={styles.FilterButtons}>
        <div className={styles.FiltersDiv}>
          <p className={styles.FilterName}>Pick-Up</p>
          <button className={styles.FilterSelection}>Airport <IoChevronDownOutline/></button>
        </div>
        <div className={styles.FiltersDiv}>
          <p className={styles.FilterName}>Return</p>
          <button className={styles.FilterSelection}>Airport <IoChevronDownOutline/></button>
        </div>
        <div className={styles.FiltersDiv}>
          <p className={styles.FilterName}>Pick-up date</p>
          <button className={styles.FilterSelection}>Select Date <FiCalendar /></button>
        </div>
        <div className={styles.FiltersDiv}>
          <p className={styles.FilterName}> Return date</p>
          <button className={styles.FilterSelection}>Select Date <FiCalendar/></button>
        </div>
        <div className={styles.FiltersDiv}>
          <p className={styles.FilterName} style={{height: "16.8px"}}></p>
          <button className={styles.FilterCars}>Find Cars</button>
        </div>
        
      </section>
      <div className={styles.ParaqrafBox}>
       <p className={styles.FilterParaqraf}>
          This starts an inquiry — not an instant booking. We confirm
          availability and price via WhatsApp.
        </p>
        <p className={styles.FilterParaqraf2}> No online payment required. We'll
          confirm the details with you first.</p>
       </div>
    </section>
  );
}

export default Filter;
