// dirham-ma/app/(dashboard)/recruiter/dashboard/page.tsx

import { Briefcase, FileText, Eye, ArrowRight } from 'lucide-react';
import Link from 'next/link';

async function getRecruiterStats() {
    return {
        activeJobs: 3,
        totalApplications: 89,
        newApplicationsThisWeek: 12,
        recentApplications: [
            { candidateName: 'Leila Alaoui', jobTitle: 'Analyste Financier Senior' },
            { candidateName: 'Karim Saadi', jobTitle: 'Chef de Projet Fintech' },
        ]
    };
}

const StatCard = ({ title, value, icon: Icon }: { title: string, value: string | number, icon: React.ElementType }) => (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between"><h3 className="text-sm font-medium text-gray-500">{title}</h3><Icon className="h-5 w-5 text-gray-400" /></div>
        <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
);

export default async function RecruiterDashboardPage() {
    const stats = await getRecruiterStats();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Dashboard Recruteur</h1>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <StatCard title="Offres Actives" value={stats.activeJobs} icon={Briefcase} />
                <StatCard title="Candidatures Totales" value={stats.totalApplications} icon={FileText} />
                <StatCard title="Nouvelles Candidatures (7j)" value={stats.newApplicationsThisWeek} icon={Eye} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-lg border bg-white p-6 shadow-sm">
                    <h3 className="font-semibold mb-4">Dernières Candidatures</h3>
                     <ul className="space-y-3">
                        {stats.recentApplications.map((app, i) => (
                            <li key={i} className="flex justify-between items-center text-sm">
                                <div>
                                    <p className="font-medium">{app.candidateName}</p>
                                    <p className="text-gray-500">pour {app.jobTitle}</p>
                                </div>
                                <Link href="#" className="text-blue-600 hover:underline">Voir</Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="rounded-lg border bg-blue-600 text-white p-6 shadow-sm flex flex-col justify-center items-start">
                    <h3 className="text-xl font-bold">Trouvez le talent parfait</h3>
                    <p className="mt-2 text-blue-100">Publiez une offre pour atteindre des milliers de professionnels qualifiés.</p>
                    <Link href="/dashboard/recruiter/post-job" className="mt-4 inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-medium text-blue-600 hover:bg-gray-100">
                        Publier une offre <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}