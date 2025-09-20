// dirham-ma/app/(admin)/monetization/subscription-plans/page.tsx

'use client';
import { useState } from 'react';
import { CreditCard, Edit2, PlusCircle } from 'lucide-react';

export default function SubscriptionPlansPage() {
    const [plans, setPlans] = useState([
        { id: 1, name: 'Premium', price: 15.00, interval: 'month', stripe_price_id: 'price_1P...', is_active: true },
        { id: 2, name: 'Corporate', price: 100.00, interval: 'month', stripe_price_id: 'price_1P...', is_active: true },
    ]);
    
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Plans d'Abonnement</h1>
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white border rounded-lg shadow-sm">
                    <div className="p-6 border-b"><h2 className="text-xl font-semibold flex items-center gap-2"><CreditCard /> Plans Actifs</h2></div>
                     <ul className="divide-y">
                        {plans.map(plan => (
                             <li key={plan.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                                <div>
                                    <p className="font-semibold text-gray-800">{plan.name}</p>
                                    <p className="text-sm text-gray-500">{plan.price.toFixed(2)}€ / {plan.interval === 'month' ? 'mois' : 'an'}</p>
                                    <p className="text-xs text-gray-400 mt-1 font-mono">Stripe ID: {plan.stripe_price_id}</p>
                                </div>
                                <button className="text-gray-400 hover:text-blue-500"><Edit2 className="w-4 h-4" /></button>
                            </li>
                        ))}
                    </ul>
                </div>
                 <div className="bg-white border rounded-lg shadow-sm h-fit">
                    <div className="p-6 border-b"><h2 className="text-xl font-semibold flex items-center gap-2"><PlusCircle /> Créer / Modifier</h2></div>
                    <form className="p-6 space-y-4">
                        <input type="text" placeholder="Nom du plan" required className="w-full border-gray-300 rounded-md" />
                        <input type="number" step="0.01" placeholder="Prix (€)" required className="w-full border-gray-300 rounded-md" />
                        <select className="w-full border-gray-300 rounded-md"><option value="month">Mensuel</option><option value="year">Annuel</option></select>
                        <input type="text" placeholder="Stripe Price ID" required className="w-full border-gray-300 rounded-md" />
                        <button type="submit" className="w-full py-2 px-4 text-sm font-medium text-white bg-blue-600 rounded-md">Sauvegarder</button>
                    </form>
                </div>
            </div>
        </div>
    );
}