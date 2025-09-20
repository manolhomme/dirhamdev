// dirham-ma/app/(dashboard)/saved-items/tenders/page.tsx

import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { format } from 'date-fns';

async function getSavedTenders() {
    return [
        { id: 'tend-3', title: 'Fourniture de solutions IT pour Dubaï Expo', issuer_name: 'DEWA', country: 'EAU', deadline: '2024-07-10T15:00:00Z' },
    ];
}

export default async function SavedTendersPage() {
    const tenders = await getSavedTenders();
    
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Mes Appels d'Offres Sauvegardés</h1>
            {tenders.length > 0 ? (
                <div className="rounded-lg border bg-white shadow-sm">
                    <ul className="divide-y">
                        {tenders.map(tender => (
                            <li key={tender.id} className="p-4 flex justify-between items-center hover:bg-gray-50">
                                <Link href={`/tenders/${tender.id}`} className="group">
                                    <p className="font-semibold group-hover:text-blue-600">{tender.title}</p>
                                    <p className="text-sm text-gray-500">{tender.issuer_name} ({tender.country}) - Limite le {format(new Date(tender.deadline), 'd MMM yyyy')}</p>
                                </Link>
                                <button className="text-gray-400 hover:text-red-500" title="Retirer des favoris">
                                    <Trash2 className="h-4 w-4"/>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                 <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <h3 className="text-lg font-medium">Aucun appel d'offres sauvegardé.</h3>
                    <p className="mt-1 text-sm text-gray-500">Suivez les opportunités B2B qui vous intéressent.</p>
                </div>
            )}
        </div>
    );
}