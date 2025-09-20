// services/eventService.ts
import { createServerClient } from '@/lib/supabase/server';

export const eventService = {
  async getUpcomingEvents() {
    const supabase = createServerClient();
    return supabase
      .from('events')
      .select('*')
      .eq('status', 'upcoming')
      .order('start_time', { ascending: true });
  }
};