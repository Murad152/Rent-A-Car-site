import styles from "./Navbar.module.css"
import logo from "../assets/Navbar/logo-dark.png"
import { FaAlignJustify } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
function Navbar () {

    return (
        <nav className={styles.Navbar}>
            <section className={styles.NavbarLeft}>
                <img className={styles.NavbarLogo} src={logo}/>
            </section>
            <section className={styles.NavbarRight}>
                <button className={styles.NavbarWhatsapbutton}><FaWhatsapp/></button>
                <button className={styles.NavbarotherButton}><FaAlignJustify/></button>
            </section>
        </nav>
    );

}
export default Navbar