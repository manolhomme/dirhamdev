// components/shared/Footer/Footer.tsx

import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.logo}>Dirham.ma</Link>
            <p className={styles.tagline}>
              L'écosystème économique et financier Maroc-EAU.
            </p>
          </div>
          <div className={styles.linksColumn}>
            <h4>Navigation</h4>
            <ul>
              <li><Link href="/news">News</Link></li>
              <li><Link href="/jobs">Emplois</Link></li>
              <li><Link href="/tenders">Appels d'offres</Link></li>
              <li><Link href="/about">À propos</Link></li>
            </ul>
          </div>
          <div className={styles.linksColumn}>
            <h4>Légal</h4>
            <ul>
              <li><Link href="/legal">Mentions Légales</Link></li>
              <li><Link href="/privacy">Politique de confidentialité</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className={styles.bottomBar}>
          <p>&copy; {currentYear} Dirham.ma. Tous droits réservés.</p>
          {/* Les icônes de réseaux sociaux iront ici */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;