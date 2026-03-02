import logo from '/logo.png'
import styles from './Navbar.module.css';

export default function Navbar() {
 
  return (
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <div className={styles.logo_container_capivara}>
            <span>Elaine</span>
            <img src={logo} alt="Capivara na frente de um notebook" />
          </div>
          <span className={styles.tavares}>TavaresWeb</span>
        </div>
      </nav> 
  )
}
