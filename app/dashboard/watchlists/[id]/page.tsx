// dirham-ma/app/(dashboard)/watchlists/[id]/page.tsx

'use client';
import Link from 'next/link';
import { Plus, Trash2 } from 'lucide-react';

async function getWatchlistDetails(id: string) {
    return {
        name: 'Actions Marocaines',
        securities: [
            { ticker: 'ATW', name: 'Attijariwafa Bank', price: 480.50, change: '+1.20%', isPositive: true },
            { ticker: 'BCP', name: 'BCP', price: 295.00, change: '+0.85%', isPositive: true },
            { ticker: 'IAM', name: 'Maroc Telecom', price: 95.70, change: '-0.30%', isPositive: false },
        ]
    };
}

export default async function WatchlistDetailPage({ params }: { params: { id: string } }) {
    const watchlist = await getWatchlistDetails(params.id);

    return (
        <div className="space-y-6">
            <div>
                 <Link href="/dashboard/watchlists" className="text-sm text-blue-600 hover:underline">&larr; Toutes mes watchlists</Link>
                 <h1 className="text-2xl font-bold mt-1">{watchlist.name}</h1>
            </div>
             <div className="rounded-lg border bg-white shadow-sm">
                 <div className="p-4 border-b">
                     <form className="flex gap-2">
                        <input type="text" placeholder="Ajouter un ticker (ex: ATW)" className="flex-grow rounded-md border-gray-300"/>
                        <button type="submit" className="flex-shrink-0 inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white"><Plus className="w-4 h-4"/> Ajouter</button>
                    </form>
                </div>
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-left">
                        <tr>
                            <th className="p-4 font-semibold">Ticker</th><th className="p-4 font-semibold">Nom</th><th className="p-4 font-semibold">Dernier Prix</th>
                            <th className="p-4 font-semibold">Variation</th><th className="p-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {watchlist.securities.map(sec => (
                            <tr key={sec.ticker}>
                                <td className="p-4 font-mono font-semibold text-blue-700">{sec.ticker}</td>
                                <td className="p-4 font-medium">{sec.name}</td>
                                <td className="p-4 font-mono">{sec.price.toFixed(2)}</td>
                                <td className={`p-4 font-semibold ${sec.isPositive ? 'text-green-600' : 'text-red-600'}`}>{sec.change}</td>
                                <td className="p-4 text-right"><button className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4"/></button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}