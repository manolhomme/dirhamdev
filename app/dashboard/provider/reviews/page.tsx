// dirham-ma/app/(dashboard)/provider/reviews/page.tsx

import { Star } from 'lucide-react';
import { format } from 'date-fns';

async function getAllReviews() {
    return [
        { id: 'rev-1', userName: 'Ahmed B.', rating: 5, comment: 'Excellent service, très réactif et professionnel.', createdAt: '2024-05-20T10:00:00Z' },
        { id: 'rev-2', userName: 'Fatima K.', rating: 4, comment: 'Bon travail, je recommande pour des missions complexes.', createdAt: '2024-05-18T14:30:00Z' },
        { id: 'rev-3', userName: 'Youssef A.', rating: 5, comment: 'Parfait, rien à redire.', createdAt: '2024-05-15T09:00:00Z' },
    ];
}

export default async function ProviderReviewsPage() {
    const reviews = await getAllReviews();
    
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Mes Avis</h1>
            <div className="rounded-lg border bg-white shadow-sm">
                <ul className="divide-y">
                    {reviews.map(review => (
                        <li key={review.id} className="p-6">
                             <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-semibold">{review.userName}</p>
                                    <div className="flex items-center gap-1 mt-1">
                                        {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />)}
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500">{format(new Date(review.createdAt), 'd MMMM yyyy')}</p>
                            </div>
                            <p className="text-sm text-gray-700 mt-3">"{review.comment}"</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}