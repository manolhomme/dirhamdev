// dirham-ma/app/(dashboard)/provider/dashboard/page.tsx

import Link from 'next/link';
import { Eye, Star, MessageSquare, ArrowRight } from 'lucide-react';

async function getProviderStats() {
    return {
        profileViews: 782,
        totalReviews: 12,
        averageRating: 4.8,
        newLeads: 3,
        recentReviews: [
            { id: 'rev-1', userName: 'Ahmed B.', rating: 5, comment: 'Excellent service, très réactif et professionnel.' },
            { id: 'rev-2', userName: 'Fatima K.', rating: 4, comment: 'Bon travail, je recommande pour des missions complexes.' },
        ]
    };
}

const StatCard = ({ title, value, icon: Icon }: { title: string, value: string | number, icon: React.ElementType }) => (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between"><h3 className="text-sm font-medium text-gray-500">{title}</h3><Icon className="h-5 w-5 text-gray-400" /></div>
        <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
);

export default async function ProviderDashboardPage() {
    const stats = await getProviderStats();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Dashboard Prestataire</h1>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <StatCard title="Vues du Profil (30j)" value={stats.profileViews} icon={Eye} />
                <StatCard title="Note Moyenne" value={`${stats.averageRating} / 5`} icon={Star} />
                <StatCard title="Nouveaux Leads" value={stats.newLeads} icon={MessageSquare} />
            </div>
            <div className="rounded-lg border bg-white shadow-sm">
                <div className="p-6 border-b flex justify-between items-center">
                    <h3 className="font-semibold">Avis Récents</h3>
                    <Link href="/dashboard/provider/reviews" className="text-sm text-blue-600 hover:underline">Voir tous</Link>
                </div>
                <ul className="divide-y">
                    {stats.recentReviews.map(review => (
                        <li key={review.id} className="p-4">
                            <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />)}
                            </div>
                            <p className="text-sm text-gray-700 mt-2">"{review.comment}"</p>
                            <p className="text-xs text-gray-500 mt-1">- {review.userName}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}