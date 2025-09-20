// dirham-ma/app/(admin)/content/events/[id]/edit/page.tsx

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';

interface EventData {
    id: string;
    title: string;
    description: string;
    start_time: string;
    end_time: string;
    type: 'webinar' | 'conference' | 'networking';
    status: 'upcoming' | 'past' | 'canceled';
    location_physical: string;
    location_virtual_url: string;
}

// Format date for datetime-local input
const toDateTimeLocal = (isoString: string) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
};

async function getEventById(id: string): Promise<EventData | null> {
    console.log(`Récupération de l'événement ID: ${id}`);
    return {
        id: id,
        title: 'Webinar: Investir dans la Fintech Marocaine',
        description: 'Description du webinar...',
        start_time: '2024-06-15T18:00:00.000Z',
        end_time: '2024-06-15T19:00:00.000Z',
        type: 'webinar',
        status: 'upcoming',
        location_physical: '',
        location_virtual_url: 'https://zoom.us/j/123456789',
    };
}

async function updateEvent(id: string, formData: FormData) {
    console.log(`Mise à jour de l'événement ${id}`, Object.fromEntries(formData.entries()));
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true };
}

export default function EditEventPage() {
    const router = useRouter();
    const params = useParams();
    const eventId = params.id as string;
    
    const [event, setEvent] = useState<EventData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (eventId) {
            getEventById(eventId).then(data => {
                setEvent(data);
                setIsLoading(false);
            });
        }
    }, [eventId]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!event) return;
        setIsSubmitting(true);
        const result = await updateEvent(event.id, new FormData(e.currentTarget));
        if (result.success) {
            alert("Événement mis à jour !");
            router.push('/admin/content/events');
        } else {
            alert("Erreur de mise à jour.");
            setIsSubmitting(false);
        }
    };

    if (isLoading) return <div>Chargement...</div>;
    if (!event) return <div>Événement non trouvé.</div>;

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Modifier l'événement</h1>
                <div className="flex gap-2">
                    <Link href="/admin/content/events"><button type="button" className="px-4 py-2 text-sm font-medium bg-white border rounded-md">Annuler</button></Link>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md disabled:bg-blue-300">
                        {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
                    </button>
                </div>
            </div>
             <div className="p-6 bg-white border rounded-lg shadow-sm space-y-6">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                    <input type="text" name="title" id="title" required defaultValue={event.title} className="w-full border-gray-300 rounded-md shadow-sm" />
                </div>
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea name="description" id="description" rows={5} defaultValue={event.description} className="w-full border-gray-300 rounded-md shadow-sm"></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="start_time" className="block text-sm font-medium text-gray-700 mb-1">Début</label>
                        <input type="datetime-local" name="start_time" id="start_time" required defaultValue={toDateTimeLocal(event.start_time)} className="w-full border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="end_time" className="block text-sm font-medium text-gray-700 mb-1">Fin</label>
                        <input type="datetime-local" name="end_time" id="end_time" defaultValue={toDateTimeLocal(event.end_time)} className="w-full border-gray-300 rounded-md shadow-sm" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                        <select name="type" id="type" defaultValue={event.type} className="w-full border-gray-300 rounded-md shadow-sm">
                            <option value="webinar">Webinar</option>
                            <option value="conference">Conférence</option>
                            <option value="networking">Networking</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
                        <select name="status" id="status" defaultValue={event.status} className="w-full border-gray-300 rounded-md shadow-sm">
                            <option value="upcoming">À venir</option>
                            <option value="past">Passé</option>
                            <option value="canceled">Annulé</option>
                        </select>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label htmlFor="location_physical" className="block text-sm font-medium text-gray-700 mb-1">Lieu (Physique)</label>
                        <input type="text" name="location_physical" id="location_physical" defaultValue={event.location_physical} className="w-full border-gray-300 rounded-md shadow-sm" />
                    </div>
                     <div>
                        <label htmlFor="location_virtual_url" className="block text-sm font-medium text-gray-700 mb-1">Lien (Virtuel)</label>
                        <input type="url" name="location_virtual_url" id="location_virtual_url" defaultValue={event.location_virtual_url} className="w-full border-gray-300 rounded-md shadow-sm" />
                    </div>
                </div>
            </div>
        </form>
    );
}