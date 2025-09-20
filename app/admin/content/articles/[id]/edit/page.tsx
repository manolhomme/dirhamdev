// dirham-ma/app/(admin)/content/articles/[id]/edit/page.tsx

'use client'; // Ce composant parent doit être client pour utiliser le hook useRouter

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';

// =================================================================================
// TYPES DE DONNÉES
// =================================================================================
type ArticleStatus = 'draft' | 'published' | 'archived';
interface ArticleData {
    id: string;
    title: string;
    content: string;
    excerpt: string;
    status: ArticleStatus;
    is_premium: boolean;
    image_url: string;
}

// =================================================================================
// SIMULATION DES ACTIONS SERVEUR
// =================================================================================
async function getArticleById(id: string): Promise<ArticleData | null> {
    console.log(`Récupération de l'article avec l'ID: ${id}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    // Simule une donnée trouvée
    if (id) {
        return {
            id: id,
            title: `Édition: Maroc-EAU : Une nouvelle ère de coopération économique`,
            content: `Ceci est le contenu de l'article. Il peut être très long et contenir du **Markdown**.\n\n- Point 1\n- Point 2`,
            excerpt: `Résumé de l'article sur la coopération économique entre les deux nations.`,
            status: 'draft',
            is_premium: true,
            image_url: 'https://example.com/image.jpg',
        };
    }
    return null;
}

async function updateArticle(id: string, formData: FormData) {
    console.log(`Mise à jour de l'article ${id} avec les données :`);
     for (let [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true };
}


// =================================================================================
// PAGE D'ÉDITION D'ARTICLE
// =================================================================================
export default function EditArticlePage() {
    const router = useRouter();
    const params = useParams();
    const articleId = params.id as string;
    
    const [article, setArticle] = useState<ArticleData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (articleId) {
            getArticleById(articleId).then(data => {
                setArticle(data);
                setIsLoading(false);
            });
        }
    }, [articleId]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!article) return;

        setIsSubmitting(true);
        const formData = new FormData(event.currentTarget);
        const result = await updateArticle(article.id, formData);

        if (result.success) {
            alert("Article mis à jour avec succès !");
            router.push('/admin/content/articles');
        } else {
            alert("Erreur lors de la mise à jour.");
            setIsSubmitting(false);
        }
    };
    
    if (isLoading) {
        return <div>Chargement de l'article...</div>;
    }

    if (!article) {
        return <div>Article non trouvé.</div>;
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Modifier l'article</h1>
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
                        {isSubmitting ? 'Enregistrement...' : 'Enregistrer les modifications'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Colonne principale */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                        <input type="text" name="title" id="title" required defaultValue={article.title} className="w-full border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">Contenu</label>
                        <textarea name="content" id="content" rows={15} defaultValue={article.content} className="w-full border-gray-300 rounded-md shadow-sm"></textarea>
                    </div>
                     <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-1">Extrait</label>
                        <textarea name="excerpt" id="excerpt" rows={3} defaultValue={article.excerpt} className="w-full border-gray-300 rounded-md shadow-sm"></textarea>
                    </div>
                </div>

                {/* Colonne latérale */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <h3 className="font-semibold mb-4">Paramètres</h3>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
                                <select name="status" id="status" defaultValue={article.status} className="w-full border-gray-300 rounded-md shadow-sm">
                                    <option value="draft">Brouillon</option>
                                    <option value="published">Publié</option>
                                    <option value="archived">Archivé</option>
                                </select>
                            </div>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" name="is_premium" id="is_premium" defaultChecked={article.is_premium} className="h-4 w-4 text-blue-600 border-gray-300 rounded" />
                                <label htmlFor="is_premium" className="text-sm font-medium text-gray-700">Article Premium</label>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <h3 className="font-semibold mb-4">Image de couverture</h3>
                         <label htmlFor="image_url" className="block text-sm font-medium text-gray-700 mb-1">URL de l'image</label>
                        <input type="url" name="image_url" id="image_url" defaultValue={article.image_url} className="w-full border-gray-300 rounded-md shadow-sm" />
                     </div>
                </div>
            </div>
        </form>
    );
}