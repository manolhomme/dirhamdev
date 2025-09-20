// dirham-ma/app/(admin)/management/tenders/[id]/edit/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

// Simulating API calls
const toDateTimeLocal = (isoString: string) => new Date(isoString).toISOString().slice(0, 16);
async function getTenderById(id: string) {
    return {
        id: id, title: 'Prestations de conseil en stratégie digitale', reference_code: 'ONCF-2024-01',
        issuer_name: 'ONCF', description: 'Description détaillée de l\'appel d\'offres...', country: 'Maroc',
        deadline: '2024-06-30T17:00:00.000Z', document_url: 'https://oncf.ma/ao/doc-01.pdf', status: 'open'
    };
}
async function updateTender(id: string, formData: FormData) {
    console.log(`Updating tender ${id}`, Object.fromEntries(formData.entries()));
    return { success: true };
}

export default function EditTenderPage() {
    const router = useRouter();
    const params = useParams();
    const tenderId = params.id as string;
    
    const [tender, setTender] = useState<any>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (tenderId) getTenderById(tenderId).then(setTender);
    }, [tenderId]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        await updateTender(tenderId, new FormData(e.currentTarget));
        alert('Appel d\'offres mis à jour !');
        router.push('/admin/management/tenders');
    };

    if (!tender) return <div>Chargement...</div>;

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Modifier l'Appel d'Offres</h1>
                <div className="flex gap-2">
                    <Link href="/admin/management/tenders"><button type="button" className="px-4 py-2 text-sm font-medium bg-white border rounded-md">Annuler</button></Link>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md disabled:bg-blue-300">
                        Sauvegarder
                    </button>
                </div>
            </div>
            <div className="p-6 bg-white border rounded-lg shadow-sm space-y-6">
                <input type="text" name="title" defaultValue={tender.title} placeholder="Titre" required className="w-full text-lg font-semibold border-gray-300 rounded-md" />
                <textarea name="description" rows={5} defaultValue={tender.description} placeholder="Description" className="w-full border-gray-300 rounded-md"></textarea>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <input type="text" name="issuer_name" defaultValue={tender.issuer_name} placeholder="Émetteur" required className="border-gray-300 rounded-md" />
                    <input type="text" name="reference_code" defaultValue={tender.reference_code} placeholder="Référence" className="border-gray-300 rounded-md" />
                    <select name="country" defaultValue={tender.country} className="border-gray-300 rounded-md"><option>Maroc</option><option>EAU</option></select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <input type="datetime-local" name="deadline" defaultValue={toDateTimeLocal(tender.deadline)} required className="border-gray-300 rounded-md" />
                    <input type="url" name="document_url" defaultValue={tender.document_url} placeholder="URL du document" className="border-gray-300 rounded-md" />
                    <select name="status" defaultValue={tender.status} className="border-gray-300 rounded-md">
                        <option value="open">Ouvert</option><option value="awarded">Attribué</option><option value="closed">Fermé</option><option value="canceled">Annulé</option>
                    </select>
                </div>
            </div>
        </form>
    );
}