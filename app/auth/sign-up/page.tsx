// dirham-ma/app/(auth)/sign-up/page.tsx

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// Simule un appel API pour l'inscription
async function signUpUser(formData: FormData) {
    console.log('Signing up user with data:', Object.fromEntries(formData));
    await new Promise(res => setTimeout(res, 1500));
    // Simule une erreur si l'email existe déjà
    if (formData.get('email') === 'exists@dirham.ma') {
        return { success: false, error: 'Un compte avec cet email existe déjà.' };
    }
    return { success: true };
}


export default function SignUpPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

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

        const result = await signUpUser(formData);
        
        if (result.success) {
            router.push('/verify-email');
        } else {
            setError(result.error || 'Une erreur est survenue.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Créer un compte</h1>
                <p className="text-sm text-gray-500">
                    Déjà membre ?{' '}
                    <Link href="/sign-in" className="font-medium text-blue-600 hover:underline">
                        Connectez-vous
                    </Link>
                </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Adresse email professionnelle</label>
                    <input id="email" name="email" type="email" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                </div>
                 <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">Mot de passe</label>
                    <input id="password" name="password" type="password" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                </div>
                <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirmer le mot de passe</label>
                    <input id="confirmPassword" name="confirmPassword" type="password" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                </div>
                <div>
                     <label htmlFor="role" className="block text-sm font-medium text-gray-700">Vous êtes un...</label>
                     <select id="role" name="role" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                        <option value="candidate">Professionnel / Candidat</option>
                        <option value="recruiter">Recruteur / Entreprise</option>
                        <option value="service_provider">Prestataire de services</option>
                    </select>
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}
                
                <p className="text-xs text-gray-500">
                    En créant un compte, vous acceptez nos{' '}
                    <Link href="/legal/terms-of-service" className="underline">Conditions d'utilisation</Link>.
                </p>

                <button type="submit" disabled={isSubmitting} className="w-full justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:bg-blue-300">
                    {isSubmitting ? 'Création du compte...' : 'S\'inscrire'}
                </button>
            </form>
        </div>
    );
}