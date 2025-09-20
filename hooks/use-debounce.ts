// hooks/use-debounce.ts

import { useState, useEffect } from 'react';

/**
 * Hook pour débattre une valeur.
 * @param value La valeur à débattre (ex: le texte d'un champ de recherche).
 * @param delay Le délai en millisecondes avant que la valeur ne soit mise à jour.
 * @returns La valeur débattue.
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Mettre en place un minuteur pour mettre à jour la valeur débattue après le délai spécifié
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Nettoyer le minuteur si la valeur change (ou si le composant est démonté)
    // Cela évite que la valeur ne soit mise à jour si l'utilisateur continue de taper
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Ne ré-exécuter l'effet que si la valeur ou le délai change

  return debouncedValue;
}