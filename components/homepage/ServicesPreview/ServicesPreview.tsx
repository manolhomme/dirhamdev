// components/homepage/ServicesPreview/ServicesPreview.tsx

import FeatureCard from '../FeatureCard/FeatureCard';
import styles from './ServicesPreview.module.css';
import { FaNewspaper, FaBriefcase, FaGavel } from 'react-icons/fa';

const ServicesPreview = () => {
  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Nos Piliers</h2>
        <div className={styles.grid}>
          <FeatureCard
            icon={<FaNewspaper />}
            title="Actualité Économique"
            description="Suivez en temps réel les analyses et les nouvelles qui façonnent les marchés marocain et émirati."
            href="/news"
          />
          <FeatureCard
            icon={<FaBriefcase />}
            title="Carrières en Finance"
            description="Accédez aux meilleures offres d'emploi dans la banque, l'assurance et le conseil."
            href="/jobs"
          />
          <FeatureCard
            icon={<FaGavel />}
            title="Appels d'Offres"
            description="Ne manquez aucune opportunité d'affaires avec notre veille des marchés publics et privés."
            href="/tenders"
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;