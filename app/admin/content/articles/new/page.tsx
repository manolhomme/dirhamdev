// dirham-ma/app/(admin)/content/articles/new/page.tsx

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// =================================================================================
// SIMULATION D'UNE ACTION SERVEUR POUR CRÉER L'ARTICLE
// =================================================================================
async function createArticle(formData: FormData) {
    // Simule un appel API
    console.log("Données envoyées au serveur :");
    for (let [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Simule une réponse de succès
    return { success: true };
}


// =================================================================================
// PAGE DE CRÉATION D'ARTICLE
// =================================================================================
export default function NewArticlePage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);
        const result = await createArticle(formData);

        if (result.success) {
            // Dans une vraie app, on afficherait un toast de succès
            alert("Article créé avec succès !");
            router.push('/admin/content/articles');
        } else {
            alert("Erreur lors de la création de l'article.");
            setIsSubmitting(false);
        }
    };
    
    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Créer un nouvel article</h1>
                <div className="flex gap-2">
                    <Link href="/admin/content/articles">
                        <button type="button" className="px-4 py-2 text-sm font-medium bg-white border rounded-md hover:bg-gray-50">
                            Annuler
                        </button>
                    </Link>
                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-blue-300"
                    >
                        {isSubmitting ? 'Publication...' : 'Publier l\'article'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Colonne principale pour le contenu */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Titre de l'article</label>
                        <input type="text" name="title" id="title" required className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                    <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">Contenu</label>
                        <textarea name="content" id="content" rows={15} placeholder="Écrivez votre article ici... (supporte le Markdown)" className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"></textarea>
                    </div>
                     <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-1">Extrait (Excerpt)</label>
                        <textarea name="excerpt" id="excerpt" rows={3} className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"></textarea>
                    </div>
                </div>

                {/* Colonne latérale pour les métadonnées */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <h3 className="font-semibold mb-4">Paramètres</h3>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
                                <select name="status" id="status" defaultValue="draft" className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                                    <option value="draft">Brouillon</option>
                                    <option value="published">Publié</option>
                                    <option value="archived">Archivé</option>
                                </select>
                            </div>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" name="is_premium" id="is_premium" className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                                <label htmlFor="is_premium" className="text-sm font-medium text-gray-700">Article Premium</label>
                            </div>
                        </div>
                    </div>
                     <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <h3 className="font-semibold mb-4">Image de couverture</h3>
                         <label htmlFor="image_url" className="block text-sm font-medium text-gray-700 mb-1">URL de l'image</label>
                        <input type="url" name="image_url" id="image_url" placeholder="https://..." className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                     </div>
                </div>
            </div>
        </form>
    );
}