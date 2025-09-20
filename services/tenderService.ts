// services/tenderService.ts
import { createServerClient } from '@/lib/supabase/server';

export const tenderService = {
  async getOpenTenders() {
    const supabase = createServerClient();
    return supabase
      .from('tenders')
      .select('*')
      .eq('status', 'open')
      .order('deadline', { ascending: true });
  }
};