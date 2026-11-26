import { BiSolidCarGarage } from "react-icons/bi";
import { FaBorderAll } from "react-icons/fa";
import { CgViewComfortable } from "react-icons/cg";
import { MdWork } from "react-icons/md";
import { PiCarProfileLight } from "react-icons/pi";
import { IoMdStarOutline } from "react-icons/io";
import { PiJeepDuotone } from "react-icons/pi";
import styles from "./Carlist.module.css";
function CarlistCategory({ category, setActiveCategory }) {
  function getIcons() {
    if (category === "all") {
      return <FaBorderAll />;
    } else if (category === "economy") {
      return <BiSolidCarGarage />;
    } else if (category === "comfort") {
      return <CgViewComfortable />;
    } else if (category === "business") {
      return <MdWork />;
    } else if (category === "luxury") {
      return <PiCarProfileLight />;
    } else if (category === "suv") {
      return <PiJeepDuotone />;
    } else if (category === "7-seater") {
      return <IoMdStarOutline />;
    }
  }
  return (
    <button className={styles.categoryButtons}
      onClick={() => {
        setActiveCategory(category);
      }}
    >
     
      
      {/**/}
      <span className={styles.iconBox}>{getIcons()}</span>
      <span className={styles.categoryText}>{category}</span>
    </button>
  );
}
export default CarlistCategory;
