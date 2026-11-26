import styles from "./Categories.module.css";
import { carlistcategory } from "../data/Data";
import Categoryitems from "./Categoryitems";
function Categories() {
  return (
    <div>
      <h2 className={styles.title}>Rental cars</h2>
      <p className={styles.paraqraf}>
        Choose the right vehicle for your trip. From economical city cars to
        SUVs, business vehicles and spacious minivans, we'll help you find the
        right option through our local rental network.
      </p>
      <div className={styles.categories}>
        {carlistcategory.map((category) => {
          if (category.category === "all") {
            return <></>;
          } else {
            return (
              <Categoryitems
                category={category.category}
                price={category.price}
                image={category.image}
              />
            );
          }
        })}
      </div>
    </div>
  );
}
export default Categories;
