// lib/supabase/client.ts

import { createBrowserClient } from '@supabase/ssr';
import { Database } from '@/lib/types/database'; // Fichier généré par Supabase CLI

// Crée un client Supabase pour une utilisation dans le navigateur.
// Les variables d'environnement NEXT_PUBLIC_ sont accessibles côté client.
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}