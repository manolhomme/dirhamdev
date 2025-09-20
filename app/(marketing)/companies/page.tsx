// dirham-ma/app/(marketing)/companies/page.tsx

import Link from 'next/link';
import Image from 'next/image';

async function getCompanies() { /* ... (simulation function) ... */ return [{ slug: 'attijariwafa-bank', name: 'Attijariwafa Bank', logo_url: '/images/placeholders/attijari-logo.png', sector: 'Banque' }]; }

export default async function CompaniesListPage() {
    const companies = await getCompanies();
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold">Annuaire des Entreprises</h1>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {companies.map(company => (
                    <Link key={company.slug} href={`/companies/${company.slug}`} className="block p-4 border rounded-lg text-center hover:shadow-lg">
                        <Image src={company.logo_url} alt={company.name} width={80} height={80} className="mx-auto rounded-md"/>
                        <h3 className="mt-4 font-semibold">{company.name}</h3>
                        <p className="text-sm text-gray-500">{company.sector}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}