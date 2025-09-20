// services/userService.ts
import { createServerClient } from '@/lib/supabase/server';

export const userService = {
  async getProfile(userId: string) {
    const supabase = createServerClient();
    return supabase.from('profiles').select('*').eq('user_id', userId).single();
  },

  async updateProfile(userId: string, profileData: any) {
    const supabase = createServerClient();
    return supabase.from('profiles').update(profileData).eq('user_id', userId);
  }
};