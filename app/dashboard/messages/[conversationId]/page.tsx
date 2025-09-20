// dirham-ma/app/(dashboard)/messages/[conversationId]/page.tsx
import { Send } from 'lucide-react';
import ConversationList from './_components/conversation-list';
import Image from 'next/image';

async function getConversation(id: string) {
    if(!id) return null;
    return {
        id,
        participant: { name: 'Fatima Alaoui', avatarUrl: '/images/placeholders/avatar-recruiter.png' },
        messages: [
            { sender: 'other', text: 'Bonjour, nous avons bien reçu votre candidature pour le poste d\'Analyste Financier.', time: '10:30' },
            { sender: 'me', text: 'Bonjour Madame Alaoui. Je vous remercie pour votre retour. Je reste à votre disposition.', time: '10:32' },
        ]
    }
}

export default async function ConversationPage({ params }: { params: { conversationId: string } }) {
    const conversation = await getConversation(params.conversationId);

    return (
        <div className="grid h-[calc(100vh-100px)] grid-cols-1 md:grid-cols-3 gap-4">
            <div className="hidden md:block md:col-span-1">
                 <ConversationList />
            </div>
            <div className="col-span-1 md:col-span-2 rounded-lg border bg-white flex flex-col">
                {conversation ? (
                    <>
                        <div className="p-4 border-b flex items-center gap-3">
                             <Image src={conversation.participant.avatarUrl} alt={conversation.participant.name} width={40} height={40} className="rounded-full" />
                             <h2 className="font-semibold">{conversation.participant.name}</h2>
                        </div>
                        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                            {conversation.messages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-xs lg:max-w-md p-3 rounded-lg ${msg.sender === 'me' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                                        <p>{msg.text}</p>
                                        <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-blue-100' : 'text-gray-500'}`}>{msg.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 border-t bg-white">
                            <form className="relative">
                                <textarea placeholder="Écrivez votre message..." rows={1} className="w-full resize-none rounded-lg border pr-12 py-2 px-3"></textarea>
                                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600">
                                    <Send className="w-5 h-5"/>
                                </button>
                            </form>
                        </div>
                    </>
                ) : <p>Conversation non trouvée.</p>}
            </div>
        </div>
    );
}