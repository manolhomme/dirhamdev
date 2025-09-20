// dirham-ma/app/(dashboard)/settings/subscription/page.tsx

'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SettingsTabs = () => { /* ... Collez le code du composant SettingsTabs ici ... */ };

async function getUserSubscription() {
    // Simule la situation : l'utilisateur a un abonnement actif
    return {
        planName: 'Premium',
        status: 'active',
        price: '15€/mois',
        renewsOn: '20 Juin 2024',
    };
}

export default async function SubscriptionPage() {
    const subscription = await getUserSubscription();
    
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Paramètres</h1>
            <SettingsTabs />
            <div className="max-w-2xl">
                {subscription ? (
                    <div className="p-6 bg-white border rounded-lg">
                        <h3 className="text-lg font-semibold">Mon Abonnement</h3>
                        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                            <div><p className="text-gray-500">Plan</p><p className="font-medium">{subscription.planName}</p></div>
                            <div><p className="text-gray-500">Statut</p><p className="font-medium text-green-600 capitalize">{subscription.status}</p></div>
                            <div><p className="text-gray-500">Prix</p><p className="font-medium">{subscription.price}</p></div>
                            <div><p className="text-gray-500">Prochain paiement</p><p className="font-medium">{subscription.renewsOn}</p></div>
                        </div>
                         <div className="mt-6 border-t pt-4 flex gap-4">
                            <button className="rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200">Gérer la facturation</button>
                            <button className="rounded-md px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50">Annuler l'abonnement</button>
                        </div>
                    </div>
                ) : (
                     <div className="p-6 bg-white border rounded-lg text-center">
                        <h3 className="text-lg font-semibold">Vous n'avez pas d'abonnement actif.</h3>
                        <p className="mt-2 text-sm text-gray-600">Passez à Premium pour un accès illimité à nos analyses, alertes avancées et bien plus.</p>
                        <Link href="/pricing" className="mt-4 inline-block rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white">Voir les offres</Link>
                    </div>
                )}
            </div>
        </div>
    );
}