// dirham-ma/app/(marketing)/news/[slug]/page.tsx
async function getArticleBySlug(slug: string) { /* ... */ return {title: 'Attijariwafa acquiert...', content: '<p>Le géant bancaire marocain...</p>'}; }
export default async function ArticlePage({ params }: { params: { slug: string } }) {
    const article = await getArticleBySlug(params.slug);
    return <div className="container mx-auto px-4 py-12 prose"><h1>{article.title}</h1><div dangerouslySetInnerHTML={{ __html: article.content }} /></div>;
}