// dirham-ma/app/(admin)/content/media/page.tsx

import { Upload } from 'lucide-react';
import Image from 'next/image';

// =================================================================================
// TYPES ET SIMULATION DE DONNÉES
// =================================================================================
interface MediaItem {
    id: string;
    file_name: string;
    file_url: string;
    file_type: string; // e.g., 'image/jpeg'
    size: number; // in bytes
}

async function getMediaItems(): Promise<MediaItem[]> {
    return [
        { id: 'media-1', file_name: 'news-1.jpg', file_url: '/images/placeholders/news-1.jpg', file_type: 'image/jpeg', size: 124000 },
        { id: 'media-2', file_name: 'pwc-logo.png', file_url: '/images/placeholders/pwc-logo.png', file_type: 'image/png', size: 15000 },
        { id: 'media-3', file_name: 'news-2.jpg', file_url: '/images/placeholders/news-2.jpg', file_type: 'image/jpeg', size: 158000 },
        { id: 'media-4', file_name: 'attijari-logo.png', file_url: '/images/placeholders/attijari-logo.png', file_type: 'image/png', size: 22000 },
        { id: 'media-5', file_name: 'news-3.jpg', file_url: '/images/placeholders/news-3.jpg', file_type: 'image/jpeg', size: 135000 },
    ];
}

// =================================================================================
// PAGE DE LA BIBLIOTHÈQUE DE MÉDIAS
// =================================================================================
export default async function MediaLibraryPage() {
    const mediaItems = await getMediaItems();
    
    return (
        <div className="space-y-6">
             <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Médiathèque</h1>
                <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 px-4 py-2">
                    <Upload className="mr-2 h-4 w-4" /> Uploader un fichier
                </button>
            </div>
            <div className="bg-white border rounded-lg shadow-sm p-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {mediaItems.map(item => (
                        <div key={item.id} className="border rounded-md overflow-hidden group relative">
                            <Image src={item.file_url} alt={item.file_name} width={200} height={200} className="object-cover w-full h-32"/>
                            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                                <p className="truncate font-semibold">{item.file_name}</p>
                                <p>{(item.size / 1024).toFixed(1)} KB</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}