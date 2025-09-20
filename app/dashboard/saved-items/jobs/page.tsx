// dirham-ma/app/(dashboard)/saved-items/jobs/page.tsx

import Link from 'next/link';
import Image from 'next/image';
import { Trash2 } from 'lucide-react';

async function getSavedJobs() {
    return [
        { id: 'job-2', title: 'Gestionnaire de Portefeuille', company: { name: 'ADCB', logo_url: '/images/placeholders/adcb-logo.png' }, location: 'Abu Dhabi, EAU', contract_type: 'CDI' },
        { id: 'job-4', title: 'Chef de Projet Fintech', company: { name: 'Attijariwafa Bank', logo_url: '/images/placeholders/attijari-logo.png' }, location: 'Casablanca, Maroc', contract_type: 'CDD' },
    ];
}

export default async function SavedJobsPage() {
    const jobs = await getSavedJobs();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Mes Offres Sauvegardées</h1>
            {jobs.length > 0 ? (
                <div className="rounded-lg border bg-white shadow-sm">
                    <ul className="divide-y">
                        {jobs.map(job => (
                            <li key={job.id} className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center hover:bg-gray-50">
                                <Link href={`/jobs/${job.id}`} className="flex items-center gap-4 group">
                                    <Image src={job.company.logo_url} alt={job.company.name} width={48} height={48} className="rounded-md border"/>
                                    <div>
                                        <p className="font-semibold group-hover:text-blue-600">{job.title}</p>
                                        <p className="text-sm text-gray-500">{job.company.name} - {job.location}</p>
                                    </div>
                                </Link>
                                <div className="flex items-center gap-4 mt-3 sm:mt-0 self-end sm:self-center">
                                    <span className="text-xs font-medium bg-gray-100 text-gray-800 px-2 py-1 rounded-full">{job.contract_type}</span>
                                    <button className="text-gray-400 hover:text-red-500" title="Retirer des favoris">
                                        <Trash2 className="h-4 w-4"/>
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <h3 className="text-lg font-medium">Aucune offre sauvegardée.</h3>
                    <p className="mt-1 text-sm text-gray-500">Cliquez sur l'icône de sauvegarde sur une offre pour la retrouver ici.</p>
                </div>
            )}
        </div>
    );
}