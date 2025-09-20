// lib/auth.ts

import { createServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

/**
 * Récupère la session utilisateur côté serveur.
 * Si aucune session n'est trouvée, redirige vers la page de connexion.
 * @returns {Promise<import('@supabase/supabase-js').User>} L'objet utilisateur.
 */
export async function requireUserSession() {
  const supabase = createServerClient();

  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    redirect('/sign-in');
  }

  return session.user;
}

/**
 * Récupère la session utilisateur et le profil associé.
 * @returns {Promise<{ user: import('@supabase/supabase-js').User; profile: any } | { user: null; profile: null }>}
 */
export async function getUserWithProfile() {
    const supabase = createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { user: null, profile: null };
    }

    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();
    
    return { user, profile };
}

/**
 * Vérifie si l'utilisateur a un rôle spécifique (ex: 'admin').
 * @param {('admin' | 'editor')} role - Le rôle requis.
 */
export async function requireAdminRole(role: 'admin' | 'editor' = 'admin') {
    const user = await requireUserSession();

    // La logique des rôles dans Supabase peut être stockée dans app_metadata
    // ou dans une table 'profiles' jointe.
    // Ici, nous supposons que la table 'users' a une colonne 'role'.
    const { data: userWithRole } = await createServerClient()
        .from('users')
        .select('role')
        .eq('id', user.id)
        .single();

    if (!userWithRole || userWithRole.role !== role) {
        // Dans une application de production, vous pourriez rediriger vers une page 403 Forbidden
        redirect('/'); 
    }

    return user;
}