// dirham-ma/app/(admin)/content/forums/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { MessageSquare, FolderPlus, Trash2 } from 'lucide-react';

// =================================================================================
// TYPES ET SIMULATION DE DONNÉES
// =================================================================================
interface Forum {
    id: string;
    title: string;
    slug: string;
    description: string;
    threads_count: number;
    posts_count: number;
}

// Mock API calls
const getForums = async (): Promise<Forum[]> => {
    return [
        { id: 'forum-1', title: 'Finance Générale', slug: 'finance-generale', description: 'Discussions générales sur la finance.', threads_count: 58, posts_count: 312 },
        { id: 'forum-2', title: 'Carrières Maroc-EAU', slug: 'carrieres-maroc-eau', description: 'Opportunités et conseils de carrière.', threads_count: 102, posts_count: 850 },
        { id: 'forum-3', title: 'Analyse Boursière', slug: 'analyse-boursiere', description: 'Discussions sur les marchés de Casablanca, Dubaï et Abu Dhabi.', threads_count: 34, posts_count: 450 },
    ];
};

const createForum = async (data: any) => {
    console.log("Création du forum (simulation)", data);
    await new Promise(res => setTimeout(res, 500));
    return { success: true };
};

// =================================================================================
// PAGE DE GESTION DES FORUMS
// =================================================================================
export default function ForumsManagementPage() {
    const [forums, setForums] = useState<Forum[]>([]);
    
    useEffect(() => {
        getForums().then(setForums);
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
        const result = await createForum(data);
        if(result.success) {
            alert("Forum créé ! (La liste ne sera pas mise à jour dans cette simulation)");
            e.currentTarget.reset();
        }
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Gérer les Forums</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white border rounded-lg shadow-sm">
                    <div className="p-6 border-b">
                        <h2 className="text-xl font-semibold flex items-center gap-2"><MessageSquare className="w-5 h-5" /> Forums existants</h2>
                    </div>
                    <ul className="divide-y">
                        {forums.map(forum => (
                            <li key={forum.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                                <div>
                                    <p className="font-semibold text-gray-800">{forum.title}</p>
                                    <p className="text-sm text-gray-500">{forum.description}</p>
                                    <p className="text-xs text-gray-400 mt-1">
                                        {forum.threads_count} discussions / {forum.posts_count} messages
                                    </p>
                                </div>
                                <button className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-white border rounded-lg shadow-sm h-fit">
                    <div className="p-6 border-b">
                         <h2 className="text-xl font-semibold flex items-center gap-2"><FolderPlus className="w-5 h-5" /> Créer un forum</h2>
                    </div>
                    <form onSubmit={handleSubmit} className="p-6 space-y-4">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                            <input type="text" name="title" id="title" required className="w-full border-gray-300 rounded-md" />
                        </div>
                         <div>
                            <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                            <input type="text" name="slug" id="slug" required className="w-full border-gray-300 rounded-md" />
                        </div>
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea name="description" id="description" rows={3} className="w-full border-gray-300 rounded-md"></textarea>
                        </div>
                        <button type="submit" className="w-full py-2 px-4 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                            Créer
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}