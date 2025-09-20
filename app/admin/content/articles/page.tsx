// dirham-ma/app/(admin)/content/articles/page.tsx

import Link from 'next/link';
import { PlusCircle, MoreHorizontal } from 'lucide-react';

// =================================================================================
// TYPES DE DONNÉES
// =================================================================================
type ArticleStatus = 'draft' | 'published' | 'archived';
interface Article {
    id: string;
    title: string;
    status: ArticleStatus;
    is_premium: boolean;
    author: { name: string; };
    published_at: string | null;
    views_count: number;
}

// =================================================================================
// SIMULATION DE L'ACCÈS AUX DONNÉES
// =================================================================================
async function getArticles(page = 1, limit = 10): Promise<{ articles: Article[], total: number }> {
    const allArticles: Article[] = Array.from({ length: 35 }, (_, i) => ({
        id: `art-${100 + i}`,
        title: `Maroc-EAU : Une nouvelle ère de coopération économique - Vol. ${i + 1}`,
        status: i % 3 === 0 ? 'draft' : (i % 3 === 1 ? 'published' : 'archived'),
        is_premium: i % 4 === 0,
        author: { name: 'Amine El Amrani' },
        published_at: i % 3 === 1 ? new Date(2024, 4, 20-i).toISOString() : null,
        views_count: Math.floor(Math.random() * 5000),
    }));

    return {
        articles: allArticles.slice((page - 1) * limit, page * limit),
        total: allArticles.length
    };
}


// =================================================================================
// PAGE LISTE DES ARTICLES
// =================================================================================
export default async function ArticlesListPage() {
    const { articles, total } = await getArticles();

    const StatusBadge = ({ status }: { status: ArticleStatus }) => {
        const styles = {
            published: 'bg-green-100 text-green-800',
            draft: 'bg-yellow-100 text-yellow-800',
            archived: 'bg-gray-100 text-gray-800',
        };
        const text = {
            published: 'Publié',
            draft: 'Brouillon',
            archived: 'Archivé',
        };
        return <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>{text[status]}</span>;
    };
    
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Articles ({total})</h1>
                <Link href="/admin/content/articles/new">
                    <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 px-4 py-2">
                        <PlusCircle className="mr-2 h-4 w-4" /> Nouvel Article
                    </button>
                </Link>
            </div>

            <div className="rounded-lg border bg-white shadow-sm">
                <div className="p-4 border-b">
                    {/* Zone pour les filtres (non implémentés ici) */}
                    <p className="text-sm text-gray-600">Filtres et recherche à venir...</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left font-semibold text-gray-600">Titre</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Statut</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Premium</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Auteur</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Date de Publication</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Vues</th>
                                <th className="p-4 text-right font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {articles.map(article => (
                                <tr key={article.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium text-gray-900 max-w-xs truncate">{article.title}</td>
                                    <td className="p-4"><StatusBadge status={article.status} /></td>
                                    <td className="p-4 text-gray-600">{article.is_premium ? 'Oui' : 'Non'}</td>
                                    <td className="p-4 text-gray-600">{article.author.name}</td>
                                    <td className="p-4 text-gray-600">
                                        {article.published_at ? new Date(article.published_at).toLocaleDateString('fr-FR') : 'N/A'}
                                    </td>
                                    <td className="p-4 text-gray-600">{article.views_count.toLocaleString('fr-FR')}</td>
                                    <td className="p-4 text-right">
                                        <Link href={`/admin/content/articles/${article.id}/edit`} className="text-blue-600 hover:underline">
                                            Modifier
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <div className="p-4 border-t text-sm text-gray-600">
                    {/* Zone pour la pagination (non implémentée ici) */}
                    <p>Pagination à venir...</p>
                </div>
            </div>
        </div>
    );
}