// lib/types.ts

// Ce fichier définit la structure de notre base de données pour TypeScript

// Interface pour un seul article, correspondant aux colonnes de notre table Supabase
export interface Article {
  id: string;
  created_at: string;
  title: string;
  slug: string;
  content?: string | null; // Le '?' signifie que le champ est optionnel
  image_url?: string | null;
  category?: string | null;
  author?: string | null;
  status: 'draft' | 'published';
  published_at?: string | null;
}

// C'est une convention pour les projets Supabase avec TypeScript.
// Elle permet au client Supabase de connaître toute la structure de votre base de données.
export interface Database {
  public: {
    Tables: {
      articles: {
        Row: Article; // Le type pour une ligne lue depuis la table
        Insert: Omit<Article, 'id' | 'created_at'>; // Le type pour insérer une nouvelle ligne
        Update: Partial<Article>; // Le type pour mettre à jour une ligne (tous les champs sont optionnels)
      };
      // Nous ajouterons les autres tables (jobs, companies, etc.) ici plus tard
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
  };
}