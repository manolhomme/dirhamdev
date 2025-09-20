// services/communityService.ts

import { createServerClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';

export const communityService = {
  /**
   * Récupère la liste de tous les forums.
   */
  async getForums() {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from('discussion_forums')
      .select('id, title, slug, description, forum_threads(count)')
      .order('title', { ascending: true });
    
    if (error) {
        console.error('Error fetching forums:', error);
        return [];
    }
    return data;
  },
  
  /**
   * Récupère un forum et ses sujets (threads) par slug.
   */
  async getForumBySlug(slug: string) {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from('discussion_forums')
      .select(`
        *,
        forum_threads (
          id, title, created_at,
          profiles ( first_name, last_name, avatar_url )
        )
      `)
      .eq('slug', slug)
      .single();

    if (error || !data) notFound();
    return data;
  },
};