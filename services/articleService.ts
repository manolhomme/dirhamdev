// services/articleService.ts

import { supabase } from "@/lib/supabase";

// Fonction pour récupérer tous les articles publiés
export async function getPublishedArticles() {
  // On utilise notre client supabase pour faire une requête à la table 'articles'
  const { data: articles, error } = await supabase
    .from('articles') // Le nom de la table que nous créerons dans Supabase
    .select('*') // Sélectionne toutes les colonnes
    .eq('status', 'published') // Filtre pour ne prendre que les articles publiés
    .order('published_at', { ascending: false }); // Trie par date de publication

  // Gestion des erreurs : si la requête échoue, on affiche l'erreur dans la console
  if (error) {
    console.error("Erreur lors de la récupération des articles:", error);
    return []; // Retourne un tableau vide en cas d'erreur
  }

  // Si tout va bien, on retourne les articles
  return articles;
}

// Nous ajouterons d'autres fonctions ici plus tard (getArticleBySlug, etc.)