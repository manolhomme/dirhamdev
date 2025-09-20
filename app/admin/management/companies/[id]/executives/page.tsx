// dirham-ma/app/(admin)/management/companies/[id]/executives/page.tsx

'use client';

import { PlusCircle, Trash2 } from 'lucide-react';

export default function CompanyExecutivesPage() {
    const executives = [
        { id: 1, name: 'Mohamed El Kettani', title: 'Président Directeur Général' },
        { id: 2, name: 'Ismail Douiri', title: 'Directeur Général Délégué' },
    ];

    return (
        <div className="space-y-6">
            <div className="bg-white border rounded-lg shadow-sm">
                 <div className="p-6 border-b"><h3 className="font-semibold">Équipe dirigeante</h3></div>
                <ul className="divide-y">
                    {executives.map(exec => (
                        <li key={exec.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                            <div>
                                <p className="font-medium">{exec.name}</p>
                                <p className="text-sm text-gray-500">{exec.title}</p>
                            </div>
                            <button className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                        </li>
                    ))}
                </ul>
            </div>
            <form className="bg-white border rounded-lg shadow-sm">
                <div className="p-6 border-b">
                    <h3 className="font-semibold flex items-center gap-2"><PlusCircle className="w-4 h-4"/> Ajouter un dirigeant</h3>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Nom complet" className="w-full border-gray-300 rounded-md" />
                    <input type="text" placeholder="Titre / Fonction" className="w-full border-gray-300 rounded-md" />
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