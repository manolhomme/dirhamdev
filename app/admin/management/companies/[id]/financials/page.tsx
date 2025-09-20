// dirham-ma/app/(admin)/management/companies/[id]/financials/page.tsx

'use client';

import { PlusCircle, Trash2 } from 'lucide-react';

export default function CompanyFinancialsPage() {
    // Données financières simulées
    const financials = [
        { year: 2023, quarter: 4, revenue: 25.4, net_income: 6.1 },
        { year: 2023, quarter: 3, revenue: 24.9, net_income: 5.9 },
        { year: 2022, quarter: 4, revenue: 23.8, net_income: 5.5 },
    ];
    
    return (
        <div className="space-y-6">
            <div className="bg-white border rounded-lg shadow-sm">
                <div className="p-6 border-b">
                    <h3 className="font-semibold">Rapports Financiers (en milliards de MAD)</h3>
                </div>
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-left">
                        <tr>
                            <th className="p-4 font-semibold">Année</th>
                            <th className="p-4 font-semibold">Trimestre</th>
                            <th className="p-4 font-semibold">Chiffre d'affaires</th>
                            <th className="p-4 font-semibold">Résultat net</th>
                            <th className="p-4 font-semibold"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {financials.map(f => (
                            <tr key={`${f.year}-Q${f.quarter}`}>
                                <td className="p-4">{f.year}</td>
                                <td className="p-4">Q{f.quarter}</td>
                                <td className="p-4">{f.revenue.toFixed(2)}</td>
                                <td className="p-4">{f.net_income.toFixed(2)}</td>
                                <td className="p-4"><button className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <form className="bg-white border rounded-lg shadow-sm">
                <div className="p-6 border-b">
                    <h3 className="font-semibold flex items-center gap-2"><PlusCircle className="w-4 h-4"/> Ajouter un rapport financier</h3>
                </div>
                <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <input type="number" placeholder="Année" className="w-full border-gray-300 rounded-md" />
                    <input type="number" placeholder="Trimestre" className="w-full border-gray-300 rounded-md" />
                    <input type="number" step="0.01" placeholder="Chiffre d'affaires" className="w-full border-gray-300 rounded-md" />
                    <input type="number" step="0.01" placeholder="Résultat net" className="w-full border-gray-300 rounded-md" />
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t text-right">
                    <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                        Ajouter
                    </button>
                </div>
            </form>
        </div>
    );
}