// lib/supabase/server.ts

import { createServerClient as createSupabaseServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { Database } from '@/lib/types/database'; // Fichier généré

// Crée un client Supabase pour une utilisation côté serveur (Server Components, Route Handlers, Server Actions).
// Il lit et écrit les cookies pour maintenir la session d'authentification.
export function createServerClient() {
  const cookieStore = cookies();

  return createSupabaseServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!, // Utiliser la clé de service pour les opérations d'admin
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value, ...options });
          } catch (error) {
            // Gérer l'erreur si les cookies sont définis dans un contexte read-only
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value: '', ...options });
          } catch (error) {
            // Gérer l'erreur
          }
        },
      },
    }
  );
}