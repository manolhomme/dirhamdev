// services/companyService.ts

import { createServerClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';

export const companyService = {
  /**
   * Récupère une liste paginée d'entreprises.
   */
  async getCompanies(page = 1, limit = 12) {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from('companies')
      .select('id, name, logo_url, sector, location, is_verified')
      .range((page - 1) * limit, page * limit - 1);
    
    if (error) return [];
    return data;
  },
  
  /**
   * Récupère les détails d'une entreprise par son ID (ou slug).
   */
  async getCompanyDetails(id: string) {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from('companies')
      .select(`
        *,
        company_financials (*),
        company_executives (*),
        jobs ( id, title, location )
      `)
      .eq('id', id)
      .single();
    
    if (error || !data) notFound();
    return data;
  },
};