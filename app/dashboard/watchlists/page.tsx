// dirham-ma/app/(dashboard)/watchlists/page.tsx

'use client';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';

export default function WatchlistsPage() {
    // Simulating user's watchlists
    const watchlists = [
        { id: 'wl-1', name: 'Actions Marocaines', description: 'Suivi des blue chips de la Bourse de Casablanca.', itemCount: 8 },
        { id: 'wl-2', name: 'Fintech EAU', description: 'Sociétés technologiques et financières à Dubaï.', itemCount: 5 },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Mes Watchlists</h1>
                {/* Un modal serait mieux ici, mais un formulaire simple suffit pour la simulation */}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                    {watchlists.map(wl => (
                        <Link href={`/dashboard/watchlists/${wl.id}`} key={wl.id} className="block p-4 bg-white border rounded-lg hover:border-blue-500">
                            <h3 className="font-semibold">{wl.name}</h3>
                            <p className="text-sm text-gray-500">{wl.description}</p>
                            <p className="text-xs text-gray-400 mt-2">{wl.itemCount} titres</p>
                        </Link>
                    ))}
                </div>
                <div className="md:col-span-1">
                     <form className="p-4 bg-white border rounded-lg space-y-4 sticky top-24">
                        <h3 className="font-semibold flex items-center gap-2"><PlusCircle className="w-4 h-4"/> Créer une watchlist</h3>
                        <input type="text" placeholder="Nom de la liste" required className="w-full rounded-md border-gray-300"/>
                        <textarea rows={2} placeholder="Description (optionnel)" className="w-full rounded-md border-gray-300"></textarea>
                        <button type="submit" className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white">Créer</button>
                    </form>
                </div>
            </div>
        </div>
    );
}