// dirham-ma/app/(admin)/management/users/page.tsx

import Link from 'next/link';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

// =================================================================================
// TYPES ET SIMULATION DE DONNÉES
// =================================================================================
type UserRole = 'candidate' | 'recruiter' | 'service_provider' | 'editor' | 'admin';
interface User {
    id: string;
    email: string;
    role: UserRole;
    is_email_verified: boolean;
    created_at: string;
    profile: { first_name: string | null; last_name: string | null; };
}

async function getUsers(): Promise<{ users: User[], total: number }> {
    return {
        users: [
            { id: 'user-1', email: 'ahmed.benali@email.com', role: 'candidate', is_email_verified: true, created_at: '2024-05-01T10:00:00Z', profile: { first_name: 'Ahmed', last_name: 'Benali' } },
            { id: 'user-2', email: 'recruteur@attijariwafa.com', role: 'recruiter', is_email_verified: true, created_at: '2024-04-20T15:30:00Z', profile: { first_name: 'Fatima', last_name: 'Alaoui' } },
            { id: 'user-3', email: 'contact@legal-experts.ma', role: 'service_provider', is_email_verified: false, created_at: '2024-04-15T09:00:00Z', profile: { first_name: null, last_name: null } },
            { id: 'user-4', email: 'admin@dirham.ma', role: 'admin', is_email_verified: true, created_at: '2024-01-10T12:00:00Z', profile: { first_name: 'Admin', last_name: 'User' } },
        ],
        total: 4,
    };
}

// =================================================================================
// PAGE LISTE DES UTILISATEURS
// =================================================================================
export default async function UsersListPage() {
    const { users, total } = await getUsers();

    const RoleBadge = ({ role }: { role: UserRole }) => {
        const styles = {
            candidate: 'bg-blue-100 text-blue-800', recruiter: 'bg-purple-100 text-purple-800',
            service_provider: 'bg-indigo-100 text-indigo-800', editor: 'bg-yellow-100 text-yellow-800', admin: 'bg-red-100 text-red-800'
        };
        const text = {
            candidate: 'Candidat', recruiter: 'Recruteur', service_provider: 'Prestataire', editor: 'Éditeur', admin: 'Admin'
        }
        return <span className={`capitalize px-2 py-1 text-xs font-medium rounded-full ${styles[role]}`}>{text[role]}</span>;
    };
    
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Utilisateurs ({total})</h1>
            <div className="rounded-lg border bg-white shadow-sm">
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left font-semibold text-gray-600">Nom</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Email</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Rôle</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Vérifié</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Inscrit le</th>
                                <th className="p-4 text-right font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {users.map(user => (
                                <tr key={user.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium text-gray-900">
                                        {user.profile.first_name || user.profile.last_name ? `${user.profile.first_name || ''} ${user.profile.last_name || ''}`.trim() : 'N/A'}
                                    </td>
                                    <td className="p-4 text-gray-600">{user.email}</td>
                                    <td className="p-4"><RoleBadge role={user.role} /></td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${user.is_email_verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                            {user.is_email_verified ? 'Oui' : 'Non'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-gray-600">{format(new Date(user.created_at), 'd MMMM yyyy', { locale: fr })}</td>
                                    <td className="p-4 text-right">
                                        <Link href={`/admin/management/users/${user.id}`} className="text-blue-600 hover:underline">
                                            Voir / Modifier
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}