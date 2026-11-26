import styles from "./Categories.module.css";

function Categoryitems({ image, category, price }) {
  return (
    <div className={styles.categoryitems}>
      <img className={styles.categoryImage} src={image} alt={category} />
      <div className={styles.categorywrites}>
      <h3 className={styles.categoryTitle}>{category}</h3>
      <p className={styles.categoryPrice}> From ₼{price}/day</p>
      <p className={styles.categoryButton}>Explore Category</p>
      </div>
    </div>
  );
}
export default Categoryitems;
