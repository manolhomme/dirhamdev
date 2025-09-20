// dirham-ma/app/(auth)/forgot-password/page.tsx

'use client';

import { useState } from 'react';
import Link from 'next/link';

// Simule l'envoi d'un email de réinitialisation
async function sendResetLink(formData: FormData) {
    console.log(`Sending reset link to: ${formData.get('email')}`);
    await new Promise(res => setTimeout(res, 1000));
    return { success: true };
}


export default function ForgotPasswordPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage(null);

        await sendResetLink(new FormData(e.currentTarget));
        
        // Pour des raisons de sécurité, on affiche toujours un message de succès
        // pour ne pas révéler si un email est enregistré ou non.
        setMessage('Si un compte est associé à cette adresse, un email de réinitialisation a été envoyé.');
        setIsSubmitting(false);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Mot de passe oublié ?</h1>
                <p className="text-sm text-gray-500">
                    Entrez votre email pour recevoir un lien de réinitialisation.
                </p>
            </div>
            
            {message ? (
                <div className="rounded-md bg-green-50 p-4">
                    <p className="text-sm text-green-800">{message}</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Adresse email</label>
                        <input id="email" name="email" type="email" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                    </div>
                    <button type="submit" disabled={isSubmitting} className="w-full justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:bg-blue-300">
                        {isSubmitting ? 'Envoi...' : 'Envoyer le lien'}
                    </button>
                </form>
            )}

            <div className="text-center">
                <Link href="/sign-in" className="text-sm font-medium text-blue-600 hover:underline">
                    &larr; Retour à la connexion
                </Link>
            </div>
        </div>
    );
}