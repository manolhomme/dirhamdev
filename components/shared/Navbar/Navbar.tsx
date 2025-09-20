// components/shared/Navbar/Navbar.tsx

import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Dirham.ma
        </Link>
        
        <nav>
          <ul className={styles.navLinks}>
            <li><Link href="/news">News</Link></li>
            <li><Link href="/jobs">Emplois</Link></li>
            <li><Link href="/tenders">Appels d'offres</Link></li>
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link href="/sign-in" className={styles.loginButton}>Connexion</Link>
          <Link href="/sign-up" className={styles.ctaButton}>Inscription</Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;