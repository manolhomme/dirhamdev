// services/adminService.ts

import { createServerClient } from '@/lib/supabase/server';

export const adminService = {
  /**
   * Récupère les statistiques clés pour le tableau de bord de l'administration.
   */
  async getDashboardStats() {
    const supabase = createServerClient();
    
    // Utilisation de `Promise.all` pour exécuter les requêtes en parallèle pour de meilleures performances.
    const [
      { count: totalUsers },
      { count: articlesPublished },
      { count: jobsPosted },
    ] = await Promise.all([
      supabase.from('users').select('*', { count: 'exact', head: true }),
      supabase.from('articles').select('*', { count: 'exact', head: true }).eq('status', 'published'),
      supabase.from('jobs').select('*', { count: 'exact', head: true }).eq('status', 'open'),
    ]);

    // La récupération des revenus nécessiterait une logique plus complexe, probablement en interrogeant la table `payments`.
    const monthlyRevenue = 4250; // Simulé pour l'instant

    return {
      totalUsers: totalUsers ?? 0,
      articlesPublished: articlesPublished ?? 0,
      jobsPosted: jobsPosted ?? 0,
      monthlyRevenue,
    };
  },
};