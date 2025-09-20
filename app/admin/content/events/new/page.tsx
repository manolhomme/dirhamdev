// dirham-ma/app/(admin)/content/events/new/page.tsx

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

async function createEvent(formData: FormData) {
    console.log("Création de l'événement...", Object.fromEntries(formData.entries()));
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true };
}

export default function NewEventPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        const result = await createEvent(new FormData(event.currentTarget));
        if (result.success) {
            alert("Événement créé avec succès !");
            router.push('/admin/content/events');
        } else {
            alert("Erreur lors de la création.");
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Créer un nouvel événement</h1>
                <div className="flex gap-2">
                    <Link href="/admin/content/events"><button type="button" className="px-4 py-2 text-sm font-medium bg-white border rounded-md hover:bg-gray-50">Annuler</button></Link>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-blue-300">
                        {isSubmitting ? 'Création...' : 'Créer l\'événement'}
                    </button>
                </div>
            </div>

            <div className="p-6 bg-white border rounded-lg shadow-sm space-y-6">
                 <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                    <input type="text" name="title" id="title" required className="w-full border-gray-300 rounded-md shadow-sm" />
                </div>
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea name="description" id="description" rows={5} className="w-full border-gray-300 rounded-md shadow-sm"></textarea>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="start_time" className="block text-sm font-medium text-gray-700 mb-1">Date et heure de début</label>
                        <input type="datetime-local" name="start_time" id="start_time" required className="w-full border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="end_time" className="block text-sm font-medium text-gray-700 mb-1">Date et heure de fin</label>
                        <input type="datetime-local" name="end_time" id="end_time" className="w-full border-gray-300 rounded-md shadow-sm" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">Type d'événement</label>
                        <select name="type" id="type" className="w-full border-gray-300 rounded-md shadow-sm">
                            <option value="webinar">Webinar</option>
                            <option value="conference">Conférence</option>
                            <option value="networking">Networking</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
                        <select name="status" id="status" defaultValue="upcoming" className="w-full border-gray-300 rounded-md shadow-sm">
                            <option value="upcoming">À venir</option>
                            <option value="past">Passé</option>
                            <option value="canceled">Annulé</option>
                        </select>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label htmlFor="location_physical" className="block text-sm font-medium text-gray-700 mb-1">Lieu (Physique)</label>
                        <input type="text" name="location_physical" id="location_physical" placeholder="Ex: Casablanca" className="w-full border-gray-300 rounded-md shadow-sm" />
                    </div>
                     <div>
                        <label htmlFor="location_virtual_url" className="block text-sm font-medium text-gray-700 mb-1">Lien (Virtuel)</label>
                        <input type="url" name="location_virtual_url" id="location_virtual_url" placeholder="https://zoom.us/..." className="w-full border-gray-300 rounded-md shadow-sm" />
                    </div>
                </div>
            </div>
        </form>
    );
}