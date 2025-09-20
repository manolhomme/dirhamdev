// hooks/use-media-query.ts

import { useState, useEffect } from 'react';

/**
 * Hook pour suivre l'état d'une media query CSS.
 * @param query La media query à suivre (ex: '(min-width: 768px)').
 * @returns {boolean} `true` si la query correspond, sinon `false`.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    // S'assurer que `window.matchMedia` est disponible (ne s'exécute pas côté serveur)
    if (typeof window === 'undefined') {
      return;
    }

    const mediaQueryList = window.matchMedia(query);

    // Fonction pour mettre à jour l'état
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };
    
    // Mettre à jour l'état initial
    setMatches(mediaQueryList.matches);

    // Ajouter l'écouteur d'événements
    // `addEventListener` est la méthode moderne, `addListener` est pour la compatibilité
    try {
      mediaQueryList.addEventListener('change', listener);
    } catch (e) {
      mediaQueryList.addListener(listener);
    }


    // Nettoyer l'écouteur lors du démontage du composant
    return () => {
      try {
        mediaQueryList.removeEventListener('change', listener);
      } catch (e) {
        mediaQueryList.removeListener(listener);
      }
    };
  }, [query]); // Ré-exécuter l'effet si la query change

  return matches;
}