// dirham-ma/app/(marketing)/news/page.tsx
import Link from 'next/link';
async function getArticles() { /* ... */ return [{slug: 'attijari-acquires-fintech', title: 'Attijariwafa acquiert...'}]; }
export default async function NewsListPage() {
    const articles = await getArticles();
    return (
        <div className="container mx-auto px-4 py-12"><h1>Actualités</h1>
            <div className="mt-8 grid md:grid-cols-3 gap-6">
                {articles.map(article => <Link key={article.slug} href={`/news/${article.slug}`} className="block p-4 border rounded">{article.title}</Link>)}
            </div>
        </div>
    );
}