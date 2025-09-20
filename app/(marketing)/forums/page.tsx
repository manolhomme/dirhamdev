// dirham-ma/app/(marketing)/forums/page.tsx
import Link from 'next/link';

async function getForums() { /* ... */ return [{ slug: 'carrieres-maroc-eau', title: 'Carrières Maroc-EAU', description: 'Conseils et opportunités', threads_count: 102 }]; }

export default async function ForumsIndexPage() {
    const forums = await getForums();
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold">Forums de Discussion</h1>
            <ul className="mt-8 space-y-4">
                {forums.map(forum => (
                    <li key={forum.slug}><Link href={`/forums/${forum.slug}`} className="block p-4 border rounded-lg hover:bg-gray-50">
                        <h3 className="font-semibold">{forum.title}</h3>
                        <p>{forum.description}</p>
                    </Link></li>
                ))}
            </ul>
        </div>
    );
}