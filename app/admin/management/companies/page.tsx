// dirham-ma/app/(admin)/management/companies/page.tsx

import Link from 'next/link';

// =================================================================================
// TYPES ET SIMULATION DE DONNÉES
// =================================================================================
interface Company {
    id: string; name: string; sector: string; location: string; is_verified: boolean;
}

async function getCompanies(): Promise<{ companies: Company[], total: number }> {
    return {
        companies: [
            { id: 'comp-1', name: 'Attijariwafa Bank', sector: 'Banque', location: 'Casablanca', is_verified: true },
            { id: 'comp-2', name: 'Wafa Assurance', sector: 'Assurance', location: 'Casablanca', is_verified: true },
            { id: 'comp-3', name: 'PwC Middle East', sector: 'Conseil', location: 'Dubaï', is_verified: false },
            { id: 'comp-4', name: 'ADCB', sector: 'Banque', location: 'Abu Dhabi', is_verified: true },
        ],
        total: 4,
    };
}

// =================================================================================
// PAGE LISTE DES ENTREPRISES
// =================================================================================
export default async function CompaniesListPage() {
    const { companies, total } = await getCompanies();
    
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Entreprises ({total})</h1>
            <div className="rounded-lg border bg-white shadow-sm">
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left font-semibold text-gray-600">Nom</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Secteur</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Localisation</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Vérifiée</th>
                                <th className="p-4 text-right font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {companies.map(company => (
                                <tr key={company.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium text-gray-900">{company.name}</td>
                                    <td className="p-4 text-gray-600">{company.sector}</td>
                                    <td className="p-4 text-gray-600">{company.location}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${company.is_verified ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {company.is_verified ? 'Oui' : 'Non'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <Link href={`/admin/management/companies/${company.id}/edit`} className="text-blue-600 hover:underline">
                                            Gérer
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}