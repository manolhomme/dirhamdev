// dirham-ma/app/(admin)/audit-logs/page.tsx

import { format } from 'date-fns';

async function getAuditLogs() {
    return [
        { id: 1, user: { email: 'admin@dirham.ma' }, action: 'article.updated', target_type: 'article', target_id: 'art-101', timestamp: '2024-05-21T10:05:00Z' },
        { id: 2, user: { email: 'editor@dirham.ma' }, action: 'article.created', target_type: 'article', target_id: 'art-125', timestamp: '2024-05-21T09:30:00Z' },
        { id: 3, user: { email: 'admin@dirham.ma' }, action: 'user.role_changed', target_type: 'user', target_id: 'user-3', timestamp: '2024-05-20T18:00:00Z' },
    ];
}

export default async function AuditLogsPage() {
    const logs = await getAuditLogs();

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Journaux d'Audit</h1>
             <div className="rounded-lg border bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                         <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left font-semibold text-gray-600">Date</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Utilisateur</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Action</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Cible</th>
                            </tr>
                        </thead>
                         <tbody className="divide-y">
                            {logs.map(log => (
                                <tr key={log.id}>
                                    <td className="p-4 text-gray-600">{format(new Date(log.timestamp), 'dd/MM/yyyy HH:mm:ss')}</td>
                                    <td className="p-4 font-medium text-gray-900">{log.user.email}</td>
                                    <td className="p-4 text-gray-600 font-mono text-xs bg-gray-50 rounded-md">{log.action}</td>
                                    <td className="p-4 text-gray-600 font-mono text-xs">{log.target_type}:{log.target_id}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}