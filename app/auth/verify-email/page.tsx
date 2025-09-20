// dirham-ma/app/(auth)/verify-email/page.tsx

'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';

// Simule le renvoi de l'email de vérification
async function resendVerificationEmail() {
    console.log('Resending verification email...');
    await new Promise(res => setTimeout(res, 1500));
    return { success: true };
}

export default function VerifyEmailPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const handleResend = async () => {
        setIsSubmitting(true);
        setMessage(null);
        await resendVerificationEmail();
        setMessage('Un nouvel email de vérification a été envoyé.');
        setIsSubmitting(false);
    };

    return (
        <div className="text-center space-y-6">
            <Mail className="mx-auto h-12 w-12 text-blue-500" />
            <div>
                <h1 className="text-2xl font-bold">Vérifiez votre boîte de réception</h1>
                <p className="mt-2 text-gray-600">
                    Nous avons envoyé un lien de vérification à votre adresse email. Veuillez cliquer sur ce lien pour activer votre compte.
                </p>
            </div>
            
            {message && (
                <div className="rounded-md bg-green-50 p-3">
                    <p className="text-sm text-green-800">{message}</p>
                </div>
            )}
            
            <div className="text-sm text-gray-500">
                <p>Vous n'avez pas reçu l'email ?</p>
                <button 
                    onClick={handleResend}
                    disabled={isSubmitting}
                    className="font-medium text-blue-600 hover:underline disabled:text-gray-400 disabled:cursor-wait"
                >
                    {isSubmitting ? 'Envoi en cours...' : 'Renvoyer l'email de vérification'}
                </button>
            </div>
        </div>
    );
}