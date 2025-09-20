// lib/utils/date-utils.ts

import { format, formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

export function formatDate(dateString: string, formatString = 'd MMMM yyyy') {
  return format(new Date(dateString), formatString, { locale: fr });
}

export function formatRelativeDate(dateString: string) {
  return formatDistanceToNow(new Date(dateString), { addSuffix: true, locale: fr });
}