// dirham-ma/app/(marketing)/events/page.tsx

import Link from 'next/link';
import { Calendar, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

async function getEvents() {
    return [
        { id: 'evt-1', title: 'Webinar: Investir dans la Fintech Marocaine', type: 'webinar', status: 'upcoming', start_time: '2024-06-15T18:00:00Z', location: 'En ligne' },
        { id: 'evt-2', title: 'Conférence Annuelle Maroc-EAU', type: 'conference', status: 'past', start_time: '2024-04-10T09:00:00Z', location: 'Casablanca' },
    ];
}

export default async function EventsListPage() {
    const events = await getEvents();
    
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-center">Événements & Conférences</h1>
            <div className="mt-10 max-w-3xl mx-auto space-y-6">
                {events.map(event => (
                    <Link href={`/events/${event.id}`} key={event.id} className="block p-6 border rounded-lg bg-white hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-center">
                            <span className="text-xs font-semibold bg-purple-100 text-purple-800 px-2 py-1 rounded-full capitalize">{event.type}</span>
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${event.status === 'upcoming' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{event.status === 'upcoming' ? 'À venir' : 'Passé'}</span>
                        </div>
                        <h2 className="mt-3 text-xl font-bold">{event.title}</h2>
                        <div className="mt-3 flex flex-col sm:flex-row gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2"><Calendar className="h-4 w-4"/> {format(new Date(event.start_time), "EEEE d MMMM yyyy 'à' HH:mm", { locale: fr })}</div>
                            <div className="flex items-center gap-2"><MapPin className="h-4 w-4"/> {event.location}</div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}