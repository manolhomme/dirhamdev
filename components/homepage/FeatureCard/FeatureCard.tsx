// components/homepage/FeatureCard/FeatureCard.tsx

import Link from 'next/link';
import styles from './FeatureCard.module.css';
import { ReactNode } from 'react';

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
};

const FeatureCard = ({ icon, title, description, href }: FeatureCardProps) => {
  return (
    <Link href={href} className={styles.card}>
      <div className={styles.iconWrapper}>{icon}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </Link>
  );
};

export default FeatureCard;