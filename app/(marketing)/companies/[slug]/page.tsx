// dirham-ma/app/(marketing)/companies/[slug]/page.tsx

import Image from 'next/image';

async function getCompanyBySlug(slug: string) { /* ... (simulation) ... */ return { name: 'Attijariwafa Bank', description: 'Leader du secteur...', logo_url: '...', website: '...', jobs: [{id: 'job-4', title: 'Chef de Projet Fintech'}] }; }

export default async function CompanyDetailPage({ params }: { params: { slug: string } }) {
    const company = await getCompanyBySlug(params.slug);
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="flex items-center gap-6"><Image src={company.logo_url} alt={company.name} width={100} height={100} className="rounded-lg border"/><div><h1 className="text-4xl font-bold">{company.name}</h1></div></div>
            <div className="mt-8 grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2"><h2>À propos</h2><p>{company.description}</p></div>
                <div><h2>Offres récentes</h2><ul>{company.jobs.map(job => <li key={job.id}>{job.title}</li>)}</ul></div>
            </div>
        </div>
    );
}