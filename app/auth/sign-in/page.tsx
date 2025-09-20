// dirham-ma/app/(auth)/sign-in/page.tsx

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// Simule un appel API pour la connexion
async function signInUser(formData: FormData) {
    const email = formData.get('email');
    console.log('Attempting sign in for:', email);
    await new Promise(res => setTimeout(res, 1000)); // Simule la latence réseau
    // Logique de test : échoue si le mot de passe est 'wrong'
    if (formData.get('password') === 'wrong') {
        return { success: false, error: 'Email ou mot de passe invalide.' };
    }
    return { success: true };
}

export default function SignInPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        const result = await signInUser(new FormData(e.currentTarget));
        
        if (result.success) {
            // Dans une vraie app, la session serait gérée par NextAuth/Clerk etc.
            // et la redirection serait automatique.
            router.push('/dashboard');
        } else {
            setError(result.error || 'Une erreur est survenue.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Connexion</h1>
                <p className="text-sm text-gray-500">
                    Pas encore de compte ?{' '}
                    <Link href="/sign-up" className="font-medium text-blue-600 hover:underline">
                        Inscrivez-vous
                    </Link>
                </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Adresse email</label>
                    <input id="email" name="email" type="email" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                </div>
                <div>
                    <div className="flex items-center justify-between">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Mot de passe</label>
                        <Link href="/forgot-password" className="text-sm font-medium text-blue-600 hover:underline">
                            Mot de passe oublié ?
                        </Link>
                    </div>
                    <input id="password" name="password" type="password" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                </div>
                
                {error && <p className="text-sm text-red-600">{error}</p>}

                <button type="submit" disabled={isSubmitting} className="w-full justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed">
                    {isSubmitting ? 'Connexion en cours...' : 'Se connecter'}
                </button>
            </form>
        </div>
    );
}