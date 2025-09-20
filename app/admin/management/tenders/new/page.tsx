// dirham-ma/app/(admin)/management/tenders/new/page.tsx

'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

async function createTender(formData: FormData) {
    console.log(`Creating tender`, Object.fromEntries(formData.entries()));
    return { success: true };
}

export default function NewTenderPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        await createTender(new FormData(e.currentTarget));
        alert('Appel d\'offres créé !');
        router.push('/admin/management/tenders');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Créer un Appel d'Offres</h1>
                <div className="flex gap-2">
                    <Link href="/admin/management/tenders"><button type="button" className="px-4 py-2 text-sm font-medium bg-white border rounded-md">Annuler</button></Link>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md disabled:bg-blue-300">
                        Créer
                    </button>
                </div>
            </div>
            <div className="p-6 bg-white border rounded-lg shadow-sm space-y-6">
                <input type="text" name="title" placeholder="Titre" required className="w-full text-lg font-semibold border-gray-300 rounded-md" />
                <textarea name="description" rows={5} placeholder="Description" className="w-full border-gray-300 rounded-md"></textarea>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <input type="text" name="issuer_name" placeholder="Émetteur" required className="border-gray-300 rounded-md" />
                    <input type="text" name="reference_code" placeholder="Référence" className="border-gray-300 rounded-md" />
                    <select name="country" className="border-gray-300 rounded-md"><option>Maroc</option><option>EAU</option></select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <input type="datetime-local" name="deadline" required className="border-gray-300 rounded-md" />
                    <input type="url" name="document_url" placeholder="URL du document" className="border-gray-300 rounded-md" />
                    <select name="status" defaultValue="open" className="border-gray-300 rounded-md">
                        <option value="open">Ouvert</option><option value="awarded">Attribué</option><option value="closed">Fermé</option><option value="canceled">Annulé</option>
                    </select>
                </div>
            </div>
        </form>
    );
}