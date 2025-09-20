// components/features/articles/CommentSection.tsx
'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface Comment {
    id: string;
    user: { name: string; avatarUrl: string; };
    content: string;
    createdAt: string;
}

interface CommentSectionProps {
    initialComments: Comment[];
}

export function CommentSection({ initialComments }: CommentSectionProps) {
    const [comments, setComments] = useState(initialComments);
    // Dans une vraie app, l'utilisateur connecté serait récupéré via un hook de session
    const currentUser = { name: "Ahmed Benali", avatarUrl: "/images/placeholders/avatar.png" };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert('Commentaire soumis (simulation)');
        // Logique pour poster un nouveau commentaire
    };

    return (
        <div className="mt-12 border-t pt-8">
            <h2 className="text-2xl font-bold">Commentaires ({comments.length})</h2>
            {/* Formulaire de commentaire */}
            <form onSubmit={handleSubmit} className="mt-6 flex items-start gap-4">
                <Image src={currentUser.avatarUrl} alt={currentUser.name} width={40} height={40} className="rounded-full" />
                <div className="flex-1">
                    <textarea rows={3} placeholder="Ajoutez votre commentaire..." className="w-full rounded-md border-gray-300" required></textarea>
                    <Button type="submit" className="mt-2">Commenter</Button>
                </div>
            </form>
            {/* Liste des commentaires */}
            <div className="mt-8 space-y-6">
                {comments.map(comment => (
                    <div key={comment.id} className="flex items-start gap-4">
                        <Image src={comment.user.avatarUrl} alt={comment.user.name} width={40} height={40} className="rounded-full" />
                        <div className="flex-1 rounded-lg bg-gray-50 p-4">
                            <p className="font-semibold">{comment.user.name}</p>
                            <p className="mt-2 text-sm text-gray-800">{comment.content}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}