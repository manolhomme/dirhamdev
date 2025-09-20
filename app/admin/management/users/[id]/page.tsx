// dirham-ma/app/(admin)/management/users/[id]/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

// =================================================================================
// TYPES ET SIMULATION DE DONNÉES
// =================================================================================
type UserRole = 'candidate' | 'recruiter' | 'service_provider' | 'editor' | 'admin';
interface UserDetails {
    id: string; email: string; role: UserRole; is_email_verified: boolean; created_at: string;
    profile: { first_name: string; last_name: string; headline: string; country: string; };
    subscription: { plan_name: string; status: string; } | null;
}

async function getUserById(id: string): Promise<UserDetails | null> {
    console.log(`Fetching user ${id}`);
    return {
        id: id, email: 'recruteur@attijariwafa.com', role: 'recruiter', is_email_verified: true, created_at: '2024-04-20T15:30:00Z',
        profile: { first_name: 'Fatima', last_name: 'Alaoui', headline: 'Talent Acquisition Manager at Attijariwafa Bank', country: 'Maroc' },
        subscription: { plan_name: 'Corporate', status: 'active' }
    };
}

async function updateUser(id: string, formData: FormData) {
    console.log(`Updating user ${id}`, Object.fromEntries(formData.entries()));
    await new Promise(res => setTimeout(res, 1000));
    return { success: true };
}


// =================================================================================
// PAGE DÉTAIL / MODIFICATION UTILISATEUR
// =================================================================================
export default function UserDetailPage() {
    const params = useParams();
    const router = useRouter();
    const userId = params.id as string;
    
    const [user, setUser] = useState<UserDetails | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    useEffect(() => {
        if(userId) getUserById(userId).then(data => { setUser(data); setIsLoading(false); });
    }, [userId]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        const result = await updateUser(userId, new FormData(e.currentTarget));
        if(result.success) {
            alert("Utilisateur mis à jour !");
            router.push('/admin/management/users');
        } else {
            alert("Erreur de mise à jour.");
            setIsSubmitting(false);
        }
    };
    
    if (isLoading) return <div>Chargement de l'utilisateur...</div>;
    if (!user) return <div>Utilisateur non trouvé.</div>;

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Utilisateur : {user.profile.first_name} {user.profile.last_name}</h1>
                <div className="flex gap-2">
                    <Link href="/admin/management/users"><button type="button" className="px-4 py-2 text-sm font-medium bg-white border rounded-md">Retour</button></Link>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md disabled:bg-blue-300">
                        {isSubmitting ? "Sauvegarde..." : "Sauvegarder"}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <h3 className="font-semibold mb-4">Profil Public</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium">Prénom</label>
                                <input type="text" name="first_name" defaultValue={user.profile.first_name} className="w-full mt-1 border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Nom</label>
                                <input type="text" name="last_name" defaultValue={user.profile.last_name} className="w-full mt-1 border-gray-300 rounded-md" />
                            </div>
                        </div>
                        <div className="mt-4">
                            <label className="block text-sm font-medium">Titre / Headline</label>
                            <input type="text" name="headline" defaultValue={user.profile.headline} className="w-full mt-1 border-gray-300 rounded-md" />
                        </div>
                    </div>
                </div>
                <div className="space-y-6">
                     <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <h3 className="font-semibold mb-4">Informations Compte</h3>
                        <div className="space-y-2 text-sm">
                            <p><span className="font-medium">Email:</span> {user.email}</p>
                            <p><span className="font-medium">Inscrit le:</span> {new Date(user.created_at).toLocaleDateString()}</p>
                            <div>
                                <label className="block text-sm font-medium">Rôle</label>
                                <select name="role" defaultValue={user.role} className="w-full mt-1 border-gray-300 rounded-md">
                                    <option value="candidate">Candidat</option>
                                    <option value="recruiter">Recruteur</option>
                                    <option value="service_provider">Prestataire</option>
                                    <option value="editor">Éditeur</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                        </div>
                    </div>
                     <div className="p-6 bg-white border rounded-lg shadow-sm">
                        <h3 className="font-semibold mb-4">Abonnement</h3>
                         <div className="space-y-2 text-sm">
                            <p><span className="font-medium">Plan:</span> {user.subscription?.plan_name || 'Aucun'}</p>
                            <p><span className="font-medium">Statut:</span> {user.subscription?.status || 'N/A'}</p>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}