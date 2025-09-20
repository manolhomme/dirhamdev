// dirham-ma/app/(dashboard)/recruiter/post-job/page.tsx

'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function PostJobPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simuler l'appel API
        await new Promise(res => setTimeout(res, 1000));
        alert('Offre publiée avec succès !');
        router.push('/dashboard/recruiter/jobs');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Publier une nouvelle offre</h1>
                 <div className="flex gap-2">
                    <Link href="/dashboard/recruiter/jobs"><button type="button" className="px-4 py-2 text-sm font-medium bg-white border rounded-md">Annuler</button></Link>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md disabled:bg-blue-300">
                        {isSubmitting ? 'Publication...' : 'Publier'}
                    </button>
                </div>
            </div>
            <div className="p-6 bg-white border rounded-lg space-y-6">
                <div>
                    <label className="block text-sm font-medium">Titre du poste</label>
                    <input type="text" name="title" required className="mt-1 w-full rounded-md border-gray-300" />
                </div>
                 <div>
                    <label className="block text-sm font-medium">Description complète</label>
                    <textarea name="description" rows={10} required className="mt-1 w-full rounded-md border-gray-300"></textarea>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium">Lieu</label>
                        <input type="text" name="location" placeholder="Ex: Casablanca, Maroc" required className="mt-1 w-full rounded-md border-gray-300" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium">Type de contrat</label>
                        <select name="contract_type" className="mt-1 w-full rounded-md border-gray-300">
                            <option>CDI</option><option>CDD</option><option>Stage</option><option>Freelance</option><option>VIE</option>
                        </select>
                    </div>
                </div>
            </div>
        </form>
    );
}