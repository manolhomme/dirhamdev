// dirham-ma/app/(marketing)/forums/[forumSlug]/page.tsx
import Link from 'next/link';

async function getForumThreads(slug: string) { /* ... */ return { forumName: 'Carrières Maroc-EAU', threads: [{ id: 'thread-1', title: 'Salaires dans la finance à Dubaï' }] }; }

export default async function ForumThreadsPage({ params }: { params: { forumSlug: string } }) {
    const { forumName, threads } = await getForumThreads(params.forumSlug);
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold">{forumName}</h1>
            <ul className="mt-8 divide-y border rounded-lg">
                {threads.map(thread => (
                    <li key={thread.id}><Link href={`/forums/${params.forumSlug}/${thread.id}`} className="block p-4 hover:bg-gray-50">
                        {thread.title}
                    </Link></li>
                ))}
            </ul>
        </div>
    );
}