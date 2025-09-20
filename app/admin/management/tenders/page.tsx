// dirham-ma/app/(admin)/management/tenders/page.tsx

import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

// =================================================================================
// TYPES ET SIMULATION DE DONNÉES
// =================================================================================
type TenderStatus = 'open' | 'awarded' | 'closed' | 'canceled';
interface Tender {
    id: string; title: string; reference_code: string; issuer_name: string;
    country: string; deadline: string; status: TenderStatus;
}

async function getTenders(): Promise<{ tenders: Tender[], total: number }> {
    return {
        tenders: [
            { id: 'tend-1', title: 'Prestations de conseil en stratégie digitale', reference_code: 'ONCF-2024-01', issuer_name: 'ONCF', country: 'Maroc', deadline: '2024-06-30T17:00:00Z', status: 'open' },
            { id: 'tend-2', title: 'Audit financier pour l\'année 2023', reference_code: 'MASEN-2024-FIN-05', issuer_name: 'MASEN', country: 'Maroc', deadline: '2024-05-15T12:00:00Z', status: 'closed' },
            { id: 'tend-3', title: 'Fourniture de solutions IT pour Dubaï Expo', reference_code: 'DEWA-IT-24-152', issuer_name: 'DEWA', country: 'EAU', deadline: '2024-07-10T15:00:00Z', status: 'open' },
        ],
        total: 3,
    };
}

// =================================================================================
// PAGE LISTE DES APPELS D'OFFRES
// =================================================================================
export default async function TendersListPage() {
    const { tenders, total } = await getTenders();
    
    const StatusBadge = ({ status }: { status: TenderStatus }) => {
        const text = { open: 'Ouvert', awarded: 'Attribué', closed: 'Fermé', canceled: 'Annulé' };
        const styles = { open: 'bg-green-100 text-green-800', awarded: 'bg-blue-100 text-blue-800', closed: 'bg-gray-100 text-gray-800', canceled: 'bg-red-100 text-red-800' };
        return <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>{text[status]}</span>;
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Appels d'Offres ({total})</h1>
                <Link href="/admin/management/tenders/new">
                    <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 px-4 py-2">
                        <PlusCircle className="mr-2 h-4 w-4" /> Nouvel Appel d'Offres
                    </button>
                </Link>
            </div>
            <div className="rounded-lg border bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left font-semibold text-gray-600">Titre</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Émetteur</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Pays</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Date Limite</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Statut</th>
                                <th className="p-4 text-right font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {tenders.map(tender => (
                                <tr key={tender.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium text-gray-900 max-w-sm truncate">{tender.title}</td>
                                    <td className="p-4 text-gray-600">{tender.issuer_name}</td>
                                    <td className="p-4 text-gray-600">{tender.country}</td>
                                    <td className="p-4 text-gray-600">{format(new Date(tender.deadline), 'd MMM yyyy, HH:mm', { locale: fr })}</td>
                                    <td className="p-4"><StatusBadge status={tender.status} /></td>
                                    <td className="p-4 text-right">
                                        <Link href={`/admin/management/tenders/${tender.id}/edit`} className="text-blue-600 hover:underline">Modifier</Link>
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