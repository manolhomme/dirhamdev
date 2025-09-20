// dirham-ma/app/(marketing)/events/[id]/page.tsx

import { Calendar, Clock, MapPin } from 'lucide-react';
import { format } from 'date-fns';

async function getEventById(id: string) {
    return {
        title: 'Webinar: Investir dans la Fintech Marocaine',
        description: 'Un panel d\'experts discutera des opportunités et des défis du secteur de la fintech au Maroc, et comment les investisseurs des EAU peuvent y participer.',
        start_time: '2024-06-15T18:00:00Z',
        end_time: '2024-06-15T19:30:00Z',
        location_physical: null,
        location_virtual_url: 'https://zoom.us/...'
    };
}

export default async function EventDetailPage({ params }: { params: { id: string } }) {
    const event = await getEventById(params.id);
    const startDate = new Date(event.start_time);
    const endDate = new Date(event.end_time);

    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 py-16">
                <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg">
                    <h1 className="text-3xl font-bold">{event.title}</h1>
                    <div className="mt-6 border-t pt-6 grid sm:grid-cols-3 gap-6 text-sm">
                        <div className="flex items-center gap-3"><Calendar className="h-5 w-5 text-blue-600"/><p><span className="font-semibold">Date</span><br/>{format(startDate, 'd MMMM yyyy')}</p></div>
                        <div className="flex items-center gap-3"><Clock className="h-5 w-5 text-blue-600"/><p><span className="font-semibold">Heure</span><br/>{format(startDate, 'HH:mm')} - {format(endDate, 'HH:mm')}</p></div>
                        <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-blue-600"/><p><span className="font-semibold">Lieu</span><br/>{event.location_physical || 'En Ligne'}</p></div>
                    </div>
                    <div className="mt-8 prose max-w-none">
                        <h2>À propos de cet événement</h2>
                        <p>{event.description}</p>
                    </div>
                    <div className="mt-8 border-t pt-6">
                        <button className="w-full rounded-md bg-blue-600 py-3 text-white font-semibold">S'inscrire</button>
                    </div>
                </div>
            </div>
        </div>
    );
}