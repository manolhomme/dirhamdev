// dirham-ma/app/(admin)/management/companies/[id]/edit/page.tsx

'use client';

export default function EditCompanyPage() {
    // Les données de la compagnie sont simulées dans le layout
    const company = {
        name: 'Attijariwafa Bank', description: 'Leader du secteur bancaire et financier au Maroc.',
        logo_url: '/images/placeholders/attijari-logo.png', website: 'https://www.attijariwafabank.com',
        location: 'Casablanca', sector: 'Banque'
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Profil de l'entreprise mis à jour (simulation).");
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white border rounded-lg shadow-sm">
            <div className="p-6 space-y-6">
                <div>
                    <label className="block text-sm font-medium">Nom de l'entreprise</label>
                    <input type="text" defaultValue={company.name} className="w-full mt-1 border-gray-300 rounded-md" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Description</label>
                    <textarea rows={4} defaultValue={company.description} className="w-full mt-1 border-gray-300 rounded-md"></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium">Secteur</label>
                        <input type="text" defaultValue={company.sector} className="w-full mt-1 border-gray-300 rounded-md" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Localisation</label>
                        <input type="text" defaultValue={company.location} className="w-full mt-1 border-gray-300 rounded-md" />
                    </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium">Site Web</label>
                        <input type="url" defaultValue={company.website} className="w-full mt-1 border-gray-300 rounded-md" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">URL du Logo</label>
                        <input type="url" defaultValue={company.logo_url} className="w-full mt-1 border-gray-300 rounded-md" />
                    </div>
                </div>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t text-right">
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                    Enregistrer les modifications
                </button>
            </div>
        </form>
    );
}