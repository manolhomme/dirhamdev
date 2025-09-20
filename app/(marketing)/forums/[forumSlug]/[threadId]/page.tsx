// dirham-ma/app/(marketing)/forums/[forumSlug]/[threadId]/page.tsx
import Image from 'next/image';

async function getThread(threadId: string) { /* ... */ return { title: 'Salaires...', posts: [{ author: { name: 'Ahmed B.', avatarUrl: '/images/placeholders/avatar.png' }, content: 'Bonjour, quelqu\'un aurait une idée...' }] }; }

export default async function ThreadPage({ params }: { params: { threadId: string } }) {
    const thread = await getThread(params.threadId);
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold">{thread.title}</h1>
            <div className="mt-8 space-y-6">
                {thread.posts.map((post, i) => (
                    <div key={i} className="flex gap-4 p-4 border rounded-lg bg-white">
                        <Image src={post.author.avatarUrl} alt={post.author.name} width={40} height={40} className="rounded-full h-10 w-10"/>
                        <div><p className="font-semibold">{post.author.name}</p><p className="mt-2">{post.content}</p></div>
                    </div>
                ))}
            </div>
        </div>
    );
}