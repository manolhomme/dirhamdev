// dirham-ma/app/(marketing)/page.tsx

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Briefcase, Newspaper } from 'lucide-react';

// NOTE: Les fonctions de simulation sont ici pour que le fichier fonctionne.
// Dans une vraie application, vous les importeriez depuis vos services.
async function getLatestArticles() {
  return [
    { id: '1', slug: 'attijariwafa-bank-acquires-stake-in-uae-fintech', title: "Attijariwafa Bank acquiert une participation stratégique", excerpt: "Cette opération majeure renforce les liens financiers...", image_url: '/images/placeholders/news-1.jpg', category: { name: 'Fusions & Acquisitions' }, published_at: '2024-05-20T10:00:00Z' },
    { id: '2', slug: 'analysis-islamic-finance-growth-in-morocco', title: "Analyse : Le boom de la finance islamique au Maroc", excerpt: "Le marché marocain de la finance participative connaît...", image_url: '/images/placeholders/news-2.jpg', category: { name: 'Analyse' }, published_at: '2024-05-19T14:30:00Z' },
  ];
}
async function getFeaturedJobs() {
  return [
    { id: 'job-1', title: 'Analyste Financier Senior', company: { name: 'Wafa Assurance', logo_url: '/images/placeholders/wafa-logo.png' }, location: 'Casablanca, Maroc', contract_type: 'CDI' },
    { id: 'job-2', title: 'Gestionnaire de Portefeuille', company: { name: 'ADCB', logo_url: '/images/placeholders/adcb-logo.png' }, location: 'Abu Dhabi, EAU', contract_type: 'CDI' },
  ];
}

export default async function HomePage() {
  const latestArticles = await getLatestArticles();
  const featuredJobs = await getFeaturedJobs();

  return (
    <main className="bg-gray-50">
      <section className="relative bg-gray-900 text-white py-20 md:py-32">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold">
            L'Écosystème Économique Maroc-Émirats.
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-300">
            Votre plateforme de référence pour l'intelligence économique et les opportunités de carrière.
          </p>
        </div>
      </section>
      {/* Autres sections ici... */}
    </main>
  );
}