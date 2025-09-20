// dirham-ma/app/(admin)/content/glossary/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { BookText, Trash2 } from 'lucide-react';

// =================================================================================
// TYPES ET SIMULATION DE DONNÉES
// =================================================================================
interface GlossaryTerm {
    id: string;
    term: string;
    slug: string;
    definition: string;
}

const getGlossaryTerms = async (): Promise<GlossaryTerm[]> => {
    return [
        { id: 'gls-1', term: 'EBITDA', slug: 'ebitda', definition: "Earnings Before Interest, Taxes, Depreciation, and Amortization. Un indicateur de la rentabilité brute d'une entreprise." },
        { id: 'gls-2', term: 'Sukuk', slug: 'sukuk', definition: "Certificat d'investissement conforme à la Charia, équivalent d'une obligation dans la finance islamique." },
        { id: 'gls-3', term: 'MASI', slug: 'masi', definition: "Moroccan All Shares Index. Principal indice boursier de la Bourse de Casablanca." },
    ];
};

// =================================================================================
// PAGE DE GESTION DU GLOSSAIRE
// =================================================================================
export default function GlossaryManagementPage() {
    const [terms, setTerms] = useState<GlossaryTerm[]>([]);

    useEffect(() => {
        getGlossaryTerms().then(setTerms);
    }, []);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert("Terme ajouté (simulation).");
        e.currentTarget.reset();
    };
    
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Gérer le Glossaire</h1>
            <div className="bg-white border rounded-lg shadow-sm">
                <div className="p-6 border-b">
                    <h2 className="text-xl font-semibold flex items-center gap-2"><BookText className="w-5 h-5" /> Termes et Définitions</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="md:col-span-2 p-6 border-r">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="text-left">
                                    <tr>
                                        <th className="py-2 font-semibold">Terme</th>
                                        <th className="py-2 font-semibold">Définition</th>
                                        <th className="py-2 font-semibold"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {terms.map(term => (
                                        <tr key={term.id}>
                                            <td className="py-2 font-medium pr-4">{term.term}</td>
                                            <td className="py-2 text-gray-600 pr-4">{term.definition}</td>
                                            <td className="py-2"><button className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="p-6">
                        <h3 className="font-semibold mb-4">Ajouter un terme</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                             <div>
                                <label htmlFor="term" className="block text-sm font-medium text-gray-700 mb-1">Terme</label>
                                <input type="text" name="term" id="term" required className="w-full border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label htmlFor="definition" className="block text-sm font-medium text-gray-700 mb-1">Définition</label>
                                <textarea name="definition" id="definition" rows={4} required className="w-full border-gray-300 rounded-md"></textarea>
                            </div>
                            <button type="submit" className="w-full py-2 px-4 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                                Ajouter au glossaire
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}