// dirham-ma/app/(auth)/reset-password/page.tsx

'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

// Simule la réinitialisation du mot de passe avec un token
async function resetPassword(formData: FormData) {
    const token = formData.get('token');
    console.log(`Resetting password with token: ${token}`);
    await new Promise(res => setTimeout(res, 1000));
    // Simule un token invalide
    if (token === 'invalid') {
        return { success: false, error: 'Ce lien est invalide ou a expiré.' };
    }
    return { success: true };
}


export default function ResetPasswordPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get('token');
    
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);
        
        const formData = new FormData(e.currentTarget);
        if (formData.get('password') !== formData.get('confirmPassword')) {
            setError('Les mots de passe ne correspondent pas.');
            setIsSubmitting(false);
            return;
        }

        // Ajoute le token au FormData
        formData.append('token', token || '');

        const result = await resetPassword(formData);
        
        if (result.success) {
            setSuccess(true);
            setTimeout(() => router.push('/sign-in'), 3000); // Redirect after 3s
        } else {
            setError(result.error || 'Une erreur est survenue.');
            setIsSubmitting(false);
        }
    };
    
    if (success) {
        return (
             <div className="text-center space-y-4">
                <h1 className="text-2xl font-bold text-green-600">Succès !</h1>
                <p>Votre mot de passe a été réinitialisé. Vous allez être redirigé vers la page de connexion.</p>
                <Link href="/sign-in" className="font-medium text-blue-600 hover:underline">
                    Se connecter maintenant
                </Link>
            </div>
        );
    }
    
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Réinitialiser le mot de passe</h1>
                <p className="text-sm text-gray-500">Choisissez un nouveau mot de passe sécurisé.</p>
            </div>
            
            {!token && <p className="text-sm text-red-600">Token manquant. Ce lien est invalide.</p>}
            
            {token && (
                 <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Nouveau mot de passe</label>
                        <input id="password" name="password" type="password" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirmer le nouveau mot de passe</label>
                        <input id="confirmPassword" name="confirmPassword" type="password" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                    </div>
                    
                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <button type="submit" disabled={isSubmitting || !token} className="w-full justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:bg-blue-300">
                        {isSubmitting ? 'Mise à jour...' : 'Réinitialiser le mot de passe'}
                    </button>
                </form>
            )}
        </div>
    );
}