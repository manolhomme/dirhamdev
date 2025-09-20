// lib/types/index.ts

// Type pour un article enrichi, prêt à être affiché dans l'UI
export type EnrichedArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image_url: string;
  author: {
    full_name: string;
    avatar_url?: string;
  };
  categories: { name: string; slug: string; }[];
  tags: { name: string; slug: string; }[];
  published_at: string;
  content: string;
};

// Type pour un utilisateur public, sans informations sensibles
export type PublicUserProfile = {
  id: string;
  first_name: string;
  last_name: string;
  avatar_url?: string;
  headline?: string;
};