// lib/constants.ts

export const SITE_NAME = 'Dirham.ma';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
export const SITE_DESCRIPTION = 'L\'Écosystème Économique et Financier Maroc-Émirats.';

export const TWITTER_HANDLE = '@dirhamma';
export const LINKEDIN_PAGE_URL = 'https://linkedin.com/company/dirham-ma';

// Limites de pagination
export const ARTICLES_PER_PAGE = 9;
export const JOBS_PER_PAGE = 10;

// Rôles utilisateurs
export const USER_ROLES = {
  CANDIDATE: 'candidate',
  RECRUITER: 'recruiter',
  SERVICE_PROVIDER: 'service_provider',
  EDITOR: 'editor',
  ADMIN: 'admin',
} as const;

// Clés pour les cookies ou le local storage
export const COOKIE_CONSENT_KEY = 'dirham_cookie_consent';