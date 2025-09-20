// dirham-ma/app/(admin)/management/providers/page.tsx

import Link from 'next/link';

// =================================================================================
// TYPES ET SIMULATION DE DONNÉES
// =================================================================================
interface ServiceProvider {
    id: string;
    company_name: string;
    contact_email: string;
    website: string | null;
    user: { email: string }; // User who owns this provider profile
}

async function getServiceProviders(): Promise<{ providers: ServiceProvider[], total: number }> {
    return {
        providers: [
            { id: 'prov-1', company_name: 'Cabinet Naciri & Associés', contact_email: 'contact@naciri-law.ma', website: 'https://naciri-law.ma', user: { email: 'k.naciri@naciri-law.ma' } },
            { id: 'prov-2', 'company_name': 'Audit Conseil Maroc', 'contact_email': 'info@audit-conseil.ma', 'website': 'https://audit-conseil.ma', user: { email: 'y.alami@audit-conseil.ma' } },
            { id: 'prov-3', 'company_name': 'MENA Comms', 'contact_email': 'hello@menacomms.ae', 'website': null, user: { email: 'sara.k@menacomms.ae' } },
        ],
        total: 3,
    };
}

// =================================================================================
// PAGE LISTE DES PRESTATAIRES
// =================================================================================
export default async function ProvidersListPage() {
    const { providers, total } = await getServiceProviders();
    
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Prestataires de Services ({total})</h1>
            <div className="rounded-lg border bg-white shadow-sm">
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left font-semibold text-gray-600">Nom de l'entreprise</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Email de contact</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Site Web</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Compte Propriétaire</th>
                                <th className="p-4 text-right font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {providers.map(provider => (
                                <tr key={provider.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium text-gray-900">{provider.company_name}</td>
                                    <td className="p-4 text-gray-600">{provider.contact_email}</td>
                                    <td className="p-4 text-gray-600">
                                        {provider.website ? <a href={provider.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{provider.website}</a> : 'N/A'}
                                    </td>
                                    <td className="p-4 text-gray-600">{provider.user.email}</td>
                                    <td className="p-4 text-right">
                                        <Link href={`/admin/management/providers/${provider.id}/edit`} className="text-blue-600 hover:underline">
                                            Modifier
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