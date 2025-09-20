// dirham-ma/app/(dashboard)/page.tsx

import Link from 'next/link';
import { ArrowRight, FileText, MessageSquare, GraduationCap } from 'lucide-react';

// Simule la récupération de données pour le résumé
async function getDashboardSummary() {
    return {
        userName: 'Ahmed',
        applicationsCount: 5,
        unreadMessages: 2,
        coursesInProgress: 1,
        recentApplications: [
            { id: 'app-1', jobTitle: 'Analyste Financier Senior', companyName: 'Wafa Assurance', status: 'submitted' },
            { id: 'app-2', jobTitle: 'Gestionnaire de Portefeuille', companyName: 'ADCB', status: 'viewed' },
        ],
    };
}

const StatCard = ({ title, value, icon: Icon, href }: { title: string, value: string | number, icon: React.ElementType, href: string }) => (
    <Link href={href} className="block rounded-lg border bg-white p-6 shadow-sm hover:border-blue-500 transition-colors">
        <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <Icon className="h-5 w-5 text-gray-400" />
        </div>
        <div className="mt-2">
            <p className="text-3xl font-bold">{value}</p>
        </div>
    </Link>
);


export default async function DashboardPage() {
    const summary = await getDashboardSummary();
    
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Bienvenue, {summary.userName} !</h1>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <StatCard title="Candidatures Envoyées" value={summary.applicationsCount} icon={FileText} href="/dashboard/applications" />
                <StatCard title="Messages Non Lus" value={summary.unreadMessages} icon={MessageSquare} href="/dashboard/messages" />
                <StatCard title="Formations en Cours" value={summary.coursesInProgress} icon={GraduationCap} href="/dashboard/education/my-courses" />
            </div>

            <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 rounded-lg border bg-white p-6 shadow-sm">
                    <h3 className="font-semibold mb-4">Candidatures Récentes</h3>
                    <ul className="space-y-4">
                        {summary.recentApplications.map(app => (
                            <li key={app.id} className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">{app.jobTitle}</p>
                                    <p className="text-sm text-gray-500">{app.companyName}</p>
                                </div>
                                <span className="text-xs font-medium bg-gray-100 text-gray-800 px-2 py-1 rounded-full capitalize">{app.status}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="md:w-1/3 rounded-lg border bg-blue-600 text-white p-6 shadow-sm flex flex-col justify-center items-start">
                    <h3 className="text-xl font-bold">Prêt pour votre prochain défi ?</h3>
                    <p className="mt-2 text-blue-100">Des milliers d'opportunités vous attendent.</p>
                    <Link href="/jobs" className="mt-4 inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-medium text-blue-600 hover:bg-gray-100">
                        Explorer les offres <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}