// dirham-ma/app/(marketing)/jobs/page.tsx

import Link from 'next/link';
import Image from 'next/image';
import { Search, MapPin, Briefcase } from 'lucide-react';

async function getJobs() {
    // Simulation d'un fetch d'offres
    return [
        { id: 'job-1', title: 'Analyste Financier Senior', company: { name: 'Wafa Assurance', logo_url: '/images/placeholders/wafa-logo.png' }, location: 'Casablanca, Maroc', contract_type: 'CDI' },
        { id: 'job-2', title: 'Gestionnaire de Portefeuille', company: { name: 'ADCB', logo_url: '/images/placeholders/adcb-logo.png' }, location: 'Abu Dhabi, EAU', contract_type: 'CDI' },
        { id: 'job-3', title: 'Consultant en Stratégie (Finance)', company: { name: 'PwC Middle East', logo_url: '/images/placeholders/pwc-logo.png' }, location: 'Dubaï, EAU', contract_type: 'VIE' },
        { id: 'job-4', title: 'Chef de Projet Fintech', company: { name: 'Attijariwafa Bank', logo_url: '/images/placeholders/attijari-logo.png' }, location: 'Casablanca, Maroc', contract_type: 'CDD' },
    ];
}

export default async function JobsListPage() {
    const jobs = await getJobs();

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-center">Trouvez votre prochaine opportunité</h1>
            {/* Barre de recherche et filtres */}
            <div className="mt-8 max-w-3xl mx-auto p-4 bg-white border rounded-lg shadow-sm flex flex-col sm:flex-row gap-2">
                <input type="text" placeholder="Titre du poste, compétence..." className="flex-grow border-gray-300 rounded-md"/>
                <input type="text" placeholder="Ville, pays..." className="flex-grow border-gray-300 rounded-md"/>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-md flex items-center justify-center gap-2"><Search className="h-4 w-4"/> Rechercher</button>
            </div>

            {/* Liste des offres */}
            <div className="mt-10 grid md:grid-cols-2 gap-6">
                {jobs.map(job => (
                    <Link href={`/jobs/${job.id}`} key={job.id} className="block p-6 border bg-white rounded-lg hover:border-blue-500 hover:shadow-md transition-all">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="font-bold text-lg">{job.title}</h2>
                                <p className="text-sm text-gray-700">{job.company.name}</p>
                            </div>
                            <Image src={job.company.logo_url} alt={`${job.company.name} logo`} width={48} height={48} className="rounded-md border"/>
                        </div>
                        <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1"><MapPin className="h-4 w-4"/> {job.location}</span>
                            <span className="flex items-center gap-1"><Briefcase className="h-4 w-4"/> {job.contract_type}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}