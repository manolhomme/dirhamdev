// dirham-ma/app/(dashboard)/recruiter/company/page.tsx

'use client';

export default function RecruiterCompanyPage() {
    // Simulating fetched company data
    const company = {
        name: 'Attijariwafa Bank',
        description: 'Leader du secteur bancaire et financier au Maroc...',
        logo_url: 'https://.../logo.png',
        website: 'https://attijariwafabank.com',
        location: 'Casablanca, Maroc',
        sector: 'Banque'
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Profil entreprise mis à jour (simulation).');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
            <h1 className="text-2xl font-bold">Profil de l'Entreprise</h1>
            <div className="p-6 bg-white border rounded-lg space-y-6">
                 <div>
                    <label className="block text-sm font-medium">Nom de l'entreprise</label>
                    <input type="text" defaultValue={company.name} required className="mt-1 w-full rounded-md border-gray-300" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Description (pour les candidats)</label>
                    <textarea rows={5} defaultValue={company.description} className="mt-1 w-full rounded-md border-gray-300"></textarea>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium">Secteur</label>
                        <input type="text" defaultValue={company.sector} required className="mt-1 w-full rounded-md border-gray-300" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium">Localisation principale</label>
                        <input type="text" defaultValue={company.location} className="mt-1 w-full rounded-md border-gray-300" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium">Site Web</label>
                    <input type="url" defaultValue={company.website} className="mt-1 w-full rounded-md border-gray-300" />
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