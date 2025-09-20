// services/jobService.ts
import { createServerClient } from '@/lib/supabase/server';

export const jobService = {
  async getJobs(filters: { query?: string; location?: string; } = {}) {
    const supabase = createServerClient();
    let query = supabase
      .from('jobs')
      .select('id, title, location, contract_type, companies(name, logo_url)')
      .eq('status', 'open');

    // Appliquer les filtres
    if (filters.query) {
      query = query.textSearch('title', filters.query);
    }
    
    return query.order('posted_at', { ascending: false });
  },
  
  async getJobDetails(id: string) {
    // ...
  }
};