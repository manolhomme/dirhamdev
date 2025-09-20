// dirham-ma/app/(dashboard)/provider/profile/page.tsx

'use client';

// Simule la récupération et la mise à jour du profil du prestataire
async function getProviderProfile() {
    return {
        company_name: 'Cabinet Naciri & Associés',
        service_description: 'Cabinet d\'avocats d\'affaires spécialisé...',
        contact_email: 'contact@naciri-law.ma',
        website: 'https://naciri-law.ma',
    };
}

export default function ProviderProfilePage() {
    // Dans une vraie app, on utiliserait useEffect pour fetch les données
    const profile = {
        company_name: 'Cabinet Naciri & Associés',
        service_description: 'Cabinet d\'avocats d\'affaires spécialisé...',
        contact_email: 'contact@naciri-law.ma',
        website: 'https://naciri-law.ma',
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Profil mis à jour (simulation).');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
            <h1 className="text-2xl font-bold">Profil Prestataire</h1>
            <div className="p-6 bg-white border rounded-lg space-y-6">
                 <div>
                    <label className="block text-sm font-medium">Nom de votre entreprise</label>
                    <input type="text" defaultValue={profile.company_name} required className="mt-1 w-full rounded-md border-gray-300" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Description de vos services</label>
                    <textarea rows={5} defaultValue={profile.service_description} className="mt-1 w-full rounded-md border-gray-300"></textarea>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium">Email de contact public</label>
                        <input type="email" defaultValue={profile.contact_email} required className="mt-1 w-full rounded-md border-gray-300" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Site Web</label>
                        <input type="url" defaultValue={profile.website} className="mt-1 w-full rounded-md border-gray-300" />
                    </div>
                </div>
            </div>
             <div className="flex justify-end">
                <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                    Enregistrer le profil
                </button>
            </div>
        </form>
    );
}