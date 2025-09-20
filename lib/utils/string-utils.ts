// lib/utils/string-utils.ts

export function-slug-ify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')           // Remplacer les espaces par -
    .replace(/[^\w\-]+/g, '')       // Supprimer les caractères non-alphanumériques
    .replace(/\-\-+/g, '-');        // Remplacer plusieurs - par un seul
}

export function-truncate-text(text: string, maxLength: number): string {
    if (text.length <= maxLength) {
        return text;
    }
    return text.slice(0, maxLength) + '…';
}