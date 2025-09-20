// hooks/use-user.ts

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';

// Ce type peut être enrichi avec les données de votre table 'profiles'
type UserDetails = User & {
    profile?: {
        first_name: string | null;
        last_name: string | null;
        avatar_url: string | null;
    }
};

export function useUser() {
  const supabase = createClient();
  const [user, setUser] = useState<UserDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        // Si un utilisateur est connecté, on récupère son profil
        const { data: profile } = await supabase
          .from('profiles')
          .select('first_name, last_name, avatar_url')
          .eq('user_id', user.id)
          .single();
        
        setUser({ ...user, profile: profile || undefined });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    };

    fetchUser();

    // Écouter les changements d'état d'authentification
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session) {
          fetchUser(); // Refetch user and profile on sign-in/sign-out
        } else {
          setUser(null);
        }
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, [supabase]);

  return { user, isLoading };
}