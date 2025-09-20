// dirham-ma/app/(marketing)/markets/securities/[ticker]/page.tsx

import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowUp, ArrowDown, Newspaper, Building, BarChart2 } from 'lucide-react';
import type { Metadata } from 'next';

// =================================================================================
// TYPES DE DONNÉES & SIMULATION DE L'ACCÈS AUX DONNÉES
// =================================================================================
interface SecurityDetails {
    ticker: string;
    name: string;
    exchange: string;
    price: number;
    change: number;
    changePercent: number;
    isPositive: boolean;
    company: {
        logo_url: string;
        description: string;
    };
    stats: {
        marketCap: string;
        peRatio: number | null;
        dividendYield: number | null;
        volume: string;
        week52High: number;
        week52Low: number;
    };
    financials: {
        year: number;
        quarter: number;
        revenue: string;
        net_income: string;
    }[];
    relatedNews: {
        slug: string;
        title: string;
        published_at: string;
    }[];
}

async function getSecurityDetailsByTicker(ticker: string): Promise<SecurityDetails | null> {
    // Dans une application réelle, vous feriez une requête à votre base de données
    // en joignant les tables securities, companies, security_prices_daily, company_financials, etc.
    
    // Simuler une donnée trouvée pour "ATW"
    if (ticker.toUpperCase() === 'ATW') {
        return {
            ticker: 'ATW',
            name: 'Attijariwafa Bank',
            exchange: 'CSE',
            price: 480.50,
            change: 5.75,
            changePercent: 1.21,
            isPositive: true,
            company: {
                logo_url: '/images/placeholders/attijari-logo.png',
                description: 'Attijariwafa Bank est le premier groupe bancaire et financier du Maghreb et un acteur de référence au sein de la zone UEMOA. En plus de l’activité bancaire, le Groupe opère, à travers des filiales spécialisées, dans tous les métiers financiers.',
            },
            stats: {
                marketCap: '102.5 Mrd MAD',
                peRatio: 12.5,
                dividendYield: 4.5,
                volume: '150,230',
                week52High: 510.00,
                week52Low: 420.75,
            },
            financials: [
                { year: 2023, quarter: 4, revenue: '25.4 Mrd', net_income: '6.1 Mrd' },
                { year: 2023, quarter: 3, revenue: '24.9 Mrd', net_income: '5.9 Mrd' },
            ],
            relatedNews: [
                { slug: 'attijariwafa-bank-acquires-stake-in-uae-fintech', title: "Attijariwafa Bank acquiert une participation stratégique...", published_at: '2024-05-20T10:00:00Z' },
                { slug: 'interview-ceo-bmce-bank-of-africa-uae-strategy', title: "Interview exclusive avec le CEO de la BMCE...", published_at: '2024-05-18T09:00:00Z' },
            ],
        };
    }
    // Simuler une donnée non trouvée
    return null;
}

// =================================================================================
// GÉNÉRATION DYNAMIQUE DES MÉTADONNÉES (SEO)
// =================================================================================
export async function generateMetadata({ params }: { params: { ticker: string } }): Promise<Metadata> {
    const security = await getSecurityDetailsByTicker(params.ticker);
    if (!security) {
        return { title: 'Titre non trouvé' };
    }
    return {
        title: `${security.name} (${security.ticker.toUpperCase()}) Cours de l'Action & Actualités | Dirham.ma`,
        description: `Consultez en temps réel le cours de l'action ${security.name}, les données financières, les statistiques clés et les dernières actualités.`,
    };
}


// =================================================================================
// COMPOSANT PAGE
// =================================================================================
export default async function SecurityPage({ params }: { params: { ticker: string } }) {
    const security = await getSecurityDetailsByTicker(params.ticker);

    if (!security) {
        notFound(); // Affiche la page 404 de Next.js
    }

    const StatItem = ({ label, value }: { label: string, value: React.ReactNode }) => (
        <li className="flex justify-between py-2 border-b text-sm">
            <span className="text-gray-600">{label}</span>
            <span className="font-medium text-gray-900">{value}</span>
        </li>
    );

    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 py-12">
                {/* 1. En-tête principal */}
                <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Image src={security.company.logo_url} alt={`${security.name} logo`} width={64} height={64} className="rounded-md border bg-white"/>
                        <div>
                            <h1 className="text-3xl font-bold">{security.name}</h1>
                            <p className="text-lg text-gray-500">{security.ticker.toUpperCase()} &middot; {security.exchange}</p>
                        </div>
                    </div>
                    <div className="text-left sm:text-right">
                        <p className="text-4xl font-bold">{security.price.toFixed(2)} <span className="text-xl font-medium text-gray-500">MAD</span></p>
                        <div className={`flex items-center justify-start sm:justify-end gap-1 text-lg font-semibold ${security.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                            {security.isPositive ? <ArrowUp size={20}/> : <ArrowDown size={20}/>}
                            <span>{security.change.toFixed(2)} ({security.changePercent.toFixed(2)}%)</span>
                        </div>
                    </div>
                </section>

                {/* 2. Contenu principal (graphique, profil, etc.) */}
                <div className="mt-8 grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Placeholder pour le graphique */}
                        <div className="p-6 bg-white border rounded-lg shadow-sm">
                            <h2 className="font-semibold flex items-center gap-2"><BarChart2 className="w-5 h-5 text-gray-500"/> Graphique du cours</h2>
                            <div className="mt-4 h-80 flex items-center justify-center bg-gray-100 rounded-md">
                                <p className="text-gray-500 text-sm">Un graphique interactif (ex: TradingView, Recharts) serait intégré ici.</p>
                            </div>
                        </div>

                        {/* Profil de l'entreprise */}
                        <div className="p-6 bg-white border rounded-lg shadow-sm">
                            <h2 className="font-semibold flex items-center gap-2"><Building className="w-5 h-5 text-gray-500"/> Profil de l'entreprise</h2>
                            <p className="mt-4 text-sm text-gray-700 leading-relaxed">{security.company.description}</p>
                        </div>
                        
                        {/* Actualités liées */}
                        <div className="p-6 bg-white border rounded-lg shadow-sm">
                            <h2 className="font-semibold flex items-center gap-2"><Newspaper className="w-5 h-5 text-gray-500"/> Actualités récentes</h2>
                            <ul className="mt-4 divide-y">
                                {security.relatedNews.map(news => (
                                    <li key={news.slug} className="py-3">
                                        <Link href={`/news/${news.slug}`} className="group">
                                            <p className="font-medium group-hover:text-blue-600">{news.title}</p>
                                            <p className="text-xs text-gray-500 mt-1">{new Date(news.published_at).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* 3. Colonne latérale (Statistiques) */}
                    <div className="lg:col-span-1">
                        <div className="p-6 bg-white border rounded-lg shadow-sm sticky top-24">
                            <h2 className="font-semibold">Statistiques Clés</h2>
                            <ul className="mt-4">
                                <StatItem label="Capitalisation" value={security.stats.marketCap} />
                                <StatItem label="Ratio P/E" value={security.stats.peRatio || 'N/A'} />
                                <StatItem label="Rendement Dividende" value={security.stats.dividendYield ? `${security.stats.dividendYield}%` : 'N/A'} />
                                <StatItem label="Volume (jour)" value={security.stats.volume} />
                                <StatItem label="Plus haut (52 sem.)" value={security.stats.week52High.toFixed(2)} />
                                <StatItem label="Plus bas (52 sem.)" value={security.stats.week52Low.toFixed(2)} />
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}