import { FunctionComponent } from "react";
import styles from './navbar.module.css';

interface NavBarProps {
    
}
 
const NavBar: FunctionComponent<NavBarProps> = () => {
    return ( 
        <>
            <nav className={styles.navbar}>
                <div className={styles.brand}>
                    <img 
                        src="/popcorn.png" 
                        alt="popcorn" 
                        className={styles.logo}
                    />
                    <h1 className={styles.title}>WatchMe</h1>
                </div>
                <ul className={styles.navlinks}>
                    <li className={styles.active}>Home</li>
                    <li>Top Series</li>
                    <li>About</li>
                </ul>
            </nav>
        </>
     );
}
 
export default NavBar;
