// components/shared/ArticleCard/ArticleCard.tsx

import Link from 'next/link';
import Image from 'next/image';
import styles from './ArticleCard.module.css';

type ArticleCardProps = {
  slug: string;
  imageUrl: string;
  category: string;
  title: string;
  author: string;
};

const ArticleCard = ({ slug, imageUrl, category, title, author }: ArticleCardProps) => {
  return (
    <article className={styles.card}>
      <Link href={`/news/${slug}`}>
        <div className={styles.imageContainer}>
          <Image src={imageUrl} alt={title} fill style={{ objectFit: 'cover' }} />
        </div>
        <div className={styles.content}>
          <span className={styles.category}>{category}</span>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.author}>par {author}</p>
        </div>
      </Link>
    </article>
  );
};

export default ArticleCard;