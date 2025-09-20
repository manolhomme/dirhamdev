// dirham-ma/app/(dashboard)/messages/page.tsx
import { MessageSquare } from 'lucide-react';
import ConversationList from './_components/conversation-list';

export default function MessagesPage() {
  return (
    <div className="grid h-[calc(100vh-100px)] grid-cols-1 md:grid-cols-3 gap-4">
      <div className="md:col-span-1">
        <ConversationList />
      </div>
      <div className="hidden md:flex md:col-span-2 flex-col items-center justify-center rounded-lg border bg-white">
        <MessageSquare className="h-16 w-16 text-gray-300" />
        <p className="mt-4 text-lg text-gray-500">Sélectionnez une conversation pour commencer</p>
      </div>
    </div>
  );
}

// Créez un fichier `dirham-ma/app/(dashboard)/messages/_components/conversation-list.tsx`
/*
'use client'
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

async function getConversations() {
    return [
        { id: 'conv-1', participant: { name: 'Fatima Alaoui', avatarUrl: '/images/placeholders/avatar-recruiter.png' }, lastMessage: 'Bonjour, nous avons bien reçu votre...', unread: true },
        { id: 'conv-2', participant: { name: 'Youssef Chennaoui', avatarUrl: '/images/placeholders/avatar-contact.png' }, lastMessage: 'Merci pour votre message. Je reviens...', unread: false },
    ];
}

export default async function ConversationList() {
    const conversations = await getConversations();
    const pathname = usePathname();

    return (
        <div className="rounded-lg border bg-white h-full overflow-y-auto">
            <div className="p-4 border-b">
                <h1 className="text-xl font-bold">Messages</h1>
            </div>
            <ul className="divide-y">
                {conversations.map(conv => (
                    <li key={conv.id}>
                        <Link href={`/dashboard/messages/${conv.id}`} className={`block p-4 hover:bg-gray-50 ${pathname.includes(conv.id) ? 'bg-blue-50' : ''}`}>
                            <div className="flex items-center gap-3">
                                <Image src={conv.participant.avatarUrl} alt={conv.participant.name} width={40} height={40} className="rounded-full" />
                                <div className="flex-1 overflow-hidden">
                                    <div className="flex justify-between items-center">
                                        <p className="font-semibold text-sm">{conv.participant.name}</p>
                                        {conv.unread && <span className="h-2 w-2 rounded-full bg-blue-500"></span>}
                                    </div>
                                    <p className="text-sm text-gray-500 truncate">{conv.lastMessage}</p>
                                </div>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
*/