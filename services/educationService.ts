// services/educationService.ts
import { createServerClient } from '@/lib/supabase/server';

export const educationService = {
  async getCourses() {
    const supabase = createServerClient();
    return supabase.from('courses').select('id, title, description, cover_image_url, difficulty');
  },
  
  async getUserCourses(userId: string) {
    // Requête plus complexe avec jointure pour voir la progression de l'utilisateur.
  }
};