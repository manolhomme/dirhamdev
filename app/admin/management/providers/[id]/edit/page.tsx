// dirham-ma/app/(admin)/management/providers/[id]/edit/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

// Simulating data fetching and updating
async function getProviderById(id: string) {
    return {
        id: id, company_name: 'Cabinet Naciri & Associés', service_description: 'Cabinet d\'avocats d\'affaires spécialisé dans les fusions-acquisitions et le droit des sociétés.',
        contact_email: 'contact@naciri-law.ma', website: 'https://naciri-law.ma', logo_url: 'https://example.com/logo-naciri.png',
    };
}
async function updateProvider(id: string, formData: FormData) {
    console.log(`Updating provider ${id}`, Object.fromEntries(formData.entries()));
    return { success: true };
}

export default function EditProviderPage() {
    const router = useRouter();
    const params = useParams();
    const providerId = params.id as string;
    
    const [provider, setProvider] = useState<any>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (providerId) getProviderById(providerId).then(setProvider);
    }, [providerId]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        const result = await updateProvider(providerId, new FormData(e.currentTarget));
        if(result.success) {
            alert('Prestataire mis à jour !');
            router.push('/admin/management/providers');
        } else {
            alert('Erreur.');
            setIsSubmitting(false);
        }
    };

    if (!provider) return <div>Chargement...</div>;
    
    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Modifier le Prestataire</h1>
                <div className="flex gap-2">
                    <Link href="/admin/management/providers"><button type="button" className="px-4 py-2 text-sm font-medium bg-white border rounded-md">Retour</button></Link>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md disabled:bg-blue-300">
                        {isSubmitting ? 'Sauvegarde...' : 'Sauvegarder'}
                    </button>
                </div>
            </div>
            <div className="p-6 bg-white border rounded-lg shadow-sm space-y-6">
                <div>
                    <label className="block text-sm font-medium">Nom de l'entreprise</label>
                    <input type="text" name="company_name" defaultValue={provider.company_name} required className="w-full mt-1 border-gray-300 rounded-md" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Description des services</label>
                    <textarea name="service_description" rows={4} defaultValue={provider.service_description} className="w-full mt-1 border-gray-300 rounded-md"></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium">Email de contact</label>
                        <input type="email" name="contact_email" defaultValue={provider.contact_email} required className="w-full mt-1 border-gray-300 rounded-md" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium">Site Web</label>
                        <input type="url" name="website" defaultValue={provider.website} className="w-full mt-1 border-gray-300 rounded-md" />
                    </div>
                </div>
            </div>
        </form>
    );
}