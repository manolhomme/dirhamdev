// dirham-ma/app/(admin)/page.tsx

import Link from 'next/link';
import { ArrowUpRight, Users, Newspaper, Briefcase, DollarSign } from 'lucide-react';

// =================================================================================
// SIMULATION DE L'ACCÈS AUX DONNÉES
// =================================================================================
async function getDashboardStats() {
    // Simule un appel API pour obtenir les statistiques
    await new Promise(resolve => setTimeout(resolve, 500)); // Simule la latence réseau
    return {
        totalUsers: { value: 1258, change: 32 },
        articlesPublished: { value: 312, change: 5 },
        jobsPosted: { value: 89, change: -2 },
        monthlyRevenue: { value: 4250, change: 150 },
    };
}

async function getRecentArticles() {
    return [
        { id: '123', title: 'Attijariwafa Bank acquiert une participation...', status: 'published' },
        { id: '124', title: 'Analyse : Le boom de la finance islamique', status: 'published' },
        { id: '125', title: 'Interview exclusive avec le CEO de la BMCE', status: 'draft' },
    ];
}

// =================================================================================
// COMPOSANTS UI SPÉCIFIQUES À LA PAGE
// =================================================================================
const StatCard = ({ title, value, change, icon: Icon }: { title: string, value: string, change: number, icon: React.ElementType }) => (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <Icon className="h-5 w-5 text-gray-400" />
        </div>
        <div className="mt-2">
            <p className="text-3xl font-bold">{value}</p>
            <p className={`mt-1 text-xs ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {change >= 0 ? `+${change}` : change} depuis le mois dernier
            </p>
        </div>
    </div>
);


// =================================================================================
// PAGE DASHBOARD
// =================================================================================
export default async function AdminDashboardPage() {
    const stats = await getDashboardStats();
    const recentArticles = await getRecentArticles();

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Tableau de bord</h1>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Utilisateurs Totaux" value={stats.totalUsers.value.toLocaleString('fr-FR')} change={stats.totalUsers.change} icon={Users} />
                <StatCard title="Articles Publiés" value={stats.articlesPublished.value.toLocaleString('fr-FR')} change={stats.articlesPublished.change} icon={Newspaper} />
                <StatCard title="Offres d'Emploi Actives" value={stats.jobsPosted.value.toLocaleString('fr-FR')} change={stats.jobsPosted.change} icon={Briefcase} />
                <StatCard title="Revenu Mensuel (EUR)" value={`${stats.monthlyRevenue.value.toLocaleString('fr-FR')} €`} change={stats.monthlyRevenue.change} icon={DollarSign} />
            </div>

            <div className="rounded-lg border bg-white shadow-sm">
                <div className="flex items-center justify-between p-6 border-b">
                    <h3 className="font-semibold">Articles Récents</h3>
                    <Link href="/admin/content/articles" className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-1">
                        Voir tout <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>
                <div className="p-6">
                    <ul className="space-y-4">
                        {recentArticles.map(article => (
                             <li key={article.id} className="flex items-center justify-between">
                                <div>
                                    <Link href={`/admin/content/articles/${article.id}/edit`} className="font-medium text-gray-800 hover:text-blue-600">{article.title}</Link>
                                    <p className="text-xs text-gray-500">ID: {article.id}</p>
                                </div>
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                    article.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                    {article.status === 'published' ? 'Publié' : 'Brouillon'}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}