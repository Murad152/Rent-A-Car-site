import styles from "./MainTwo.module.css";

function Main2() {
  return (
    <section>
      <section className={styles.featuressection}>
        <div className={styles.featurescontainer}>
          <div className={styles.featuresgrid}>
            <div className={styles.featureitem}>
              <span className={styles.featurenumber}>01</span>
              <div className={styles.featurecontent}>
                <h3 className={styles.featuretitle}>LOCAL EXPERIENCE</h3>
                <p className={styles.featuredesc}>
                  Our local rental partners bring 5 years of handson experience
                  in car rental and transportation in Azerbaijan.
                </p>
              </div>
            </div>

            <div className={styles.featureitem}>
              <span className={styles.featurenumber}>02</span>
              <div className={styles.featurecontent}>
                <h3 className={styles.featuretitle}>REAL HUMAN SUPPORT</h3>
                <p className={styles.featuredesc}>
                  Talk directly with us on WhatsApp or phone. We confirm
                  availability and help coordinate your booking.
                </p>
              </div>
            </div>

            <div className={styles.featureitem}>
              <span className={styles.featurenumber}>03</span>
              <div className={styles.featurecontent}>
                <h3 className={styles.featuretitle}>VEHICLE BACKUP</h3>
                <p className={styles.featuredesc}>
                  If a covered technical issue occurs during your rental, we
                  arrange a replacement vehicle of the same or higher value,
                  subject to the applicable rental conditions.
                </p>
              </div>
            </div>

            <div className={styles.featureitem}>
              <span className={styles.featurenumber}>04</span>
              <div className={styles.featurecontent}>
                <h3 className={styles.featuretitle}>FLEXIBLE BOOKING</h3>
                <p className={styles.featuredesc}>
                  Final availability, pricing and rental conditions are
                  confirmed before booking. Confirmed bookings can be cancelled
                  free of charge at any time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
export default Main2;
