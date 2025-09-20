// dirham-ma/app/(admin)/content/events/page.tsx

import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

// =================================================================================
// TYPES ET SIMULATION DE DONNÉES
// =================================================================================
type EventType = 'webinar' | 'conference' | 'networking';
type EventStatus = 'upcoming' | 'past' | 'canceled';
interface Event {
    id: string;
    title: string;
    type: EventType;
    status: EventStatus;
    start_time: string;
    location_physical: string | null;
}

async function getEvents(): Promise<{ events: Event[], total: number }> {
    return {
        events: [
            { id: 'evt-1', title: 'Webinar: Investir dans la Fintech Marocaine', type: 'webinar', status: 'upcoming', start_time: '2024-06-15T18:00:00Z', location_physical: null },
            { id: 'evt-2', title: 'Conférence Annuelle Maroc-EAU', type: 'conference', status: 'past', start_time: '2024-04-10T09:00:00Z', location_physical: 'Casablanca' },
            { id: 'evt-3', title: 'Soirée Networking Finance', type: 'networking', status: 'canceled', start_time: '2024-05-25T19:00:00Z', location_physical: 'Dubaï' },
        ],
        total: 3,
    };
}

// =================================================================================
// PAGE LISTE DES ÉVÉNEMENTS
// =================================================================================
export default async function EventsListPage() {
    const { events, total } = await getEvents();
    
    const TypeBadge = ({ type }: { type: EventType }) => {
        const styles = { webinar: 'bg-indigo-100 text-indigo-800', conference: 'bg-blue-100 text-blue-800', networking: 'bg-purple-100 text-purple-800' };
        return <span className={`capitalize px-2 py-1 text-xs font-medium rounded-full ${styles[type]}`}>{type}</span>;
    };
    
    const StatusBadge = ({ status }: { status: EventStatus }) => {
        const text = { upcoming: 'À venir', past: 'Passé', canceled: 'Annulé' };
        const styles = { upcoming: 'bg-green-100 text-green-800', past: 'bg-gray-100 text-gray-800', canceled: 'bg-red-100 text-red-800' };
        return <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>{text[status]}</span>;
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Événements ({total})</h1>
                <Link href="/admin/content/events/new">
                    <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 px-4 py-2">
                        <PlusCircle className="mr-2 h-4 w-4" /> Nouvel Événement
                    </button>
                </Link>
            </div>
            <div className="rounded-lg border bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left font-semibold text-gray-600">Titre</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Type</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Statut</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Date de début</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Lieu</th>
                                <th className="p-4 text-right font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {events.map(event => (
                                <tr key={event.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium text-gray-900">{event.title}</td>
                                    <td className="p-4"><TypeBadge type={event.type} /></td>
                                    <td className="p-4"><StatusBadge status={event.status} /></td>
                                    <td className="p-4 text-gray-600">{format(new Date(event.start_time), 'd MMMM yyyy, HH:mm', { locale: fr })}</td>
                                    <td className="p-4 text-gray-600">{event.location_physical || 'En ligne'}</td>
                                    <td className="p-4 text-right">
                                        <Link href={`/admin/content/events/${event.id}/edit`} className="text-blue-600 hover:underline">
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