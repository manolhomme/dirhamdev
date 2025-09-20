// dirham-ma/app/(admin)/monetization/payments/page.tsx

import { format } from 'date-fns';

async function getPayments() {
    return {
        payments: [
            { id: 'pay-1', user: { email: 'recruteur@attijariwafa.com' }, amount: 100.00, currency: 'EUR', status: 'succeeded', provider_payment_id: 'pi_3P...', created_at: '2024-05-20T10:00:00Z' },
            { id: 'pay-2', user: { email: 'pro@user.com' }, amount: 15.00, currency: 'EUR', status: 'succeeded', provider_payment_id: 'pi_3P...', created_at: '2024-05-19T14:30:00Z' },
            { id: 'pay-3', user: { email: 'failed@user.com' }, amount: 15.00, currency: 'EUR', status: 'failed', provider_payment_id: 'pi_3P...', created_at: '2024-05-18T09:00:00Z' },
        ], total: 3
    };
}

export default async function PaymentsPage() {
    const { payments, total } = await getPayments();

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Historique des Paiements ({total})</h1>
            <div className="rounded-lg border bg-white shadow-sm">
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left font-semibold text-gray-600">Utilisateur</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Montant</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Statut</th>
                                <th className="p-4 text-left font-semibold text-gray-600">ID de Paiement</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {payments.map(p => (
                                <tr key={p.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium text-gray-900">{p.user.email}</td>
                                    <td className="p-4 text-gray-600">{p.amount.toFixed(2)} {p.currency}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${p.status === 'succeeded' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{p.status}</span>
                                    </td>
                                    <td className="p-4 text-gray-600 font-mono text-xs">{p.provider_payment_id}</td>
                                    <td className="p-4 text-gray-600">{format(new Date(p.created_at), 'dd/MM/yyyy HH:mm')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}