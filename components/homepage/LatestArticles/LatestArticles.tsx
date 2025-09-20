// components/homepage/LatestArticles/LatestArticles.tsx

import ArticleCard from '@/components/shared/ArticleCard/ArticleCard';
import { getPublishedArticles } from '@/services/articleService';
import styles from './LatestArticles.module.css';

// Ce composant est maintenant un "Server Component" asynchrone
// Il peut directement appeler des fonctions qui récupèrent des données
export default async function LatestArticles() {
  
  // On appelle notre service pour récupérer les articles depuis Supabase
  const articles = await getPublishedArticles();

  // Si aucun article n'est trouvé, on peut afficher un message
  if (!articles || articles.length === 0) {
    return (
      <section className={styles.latestArticlesSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>À la une</h2>
          <p style={{ textAlign: 'center' }}>Aucun article à afficher pour le moment.</p>
        </div>
      </section>
    );
  }
  
  return (
    <section className={styles.latestArticlesSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>À la une</h2>
        <div className={styles.grid}>
          {articles.map((article) => (
            <ArticleCard 
              key={article.id} 
              slug={article.slug}
              // Utilise une image par défaut si image_url est vide
              imageUrl={article.image_url || 'https://picsum.photos/seed/default/600/400'}
              category={article.category || 'Non classé'}
              title={article.title}
              author={article.author || 'Anonyme'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}