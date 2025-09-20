// components/homepage/HeroSection/HeroSection.tsx

import Link from 'next/link';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <h1 className={styles.headline}>
          Le Carrefour de la Finance entre le Maroc et les Émirats
        </h1>
        <p className={styles.subheadline}>
          Informations exclusives, opportunités de carrière et appels d'offres ciblés pour les professionnels du secteur.
        </p>
        <Link href="/jobs" className={styles.ctaButton}>
          Découvrir les offres
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;