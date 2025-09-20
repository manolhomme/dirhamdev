// dirham-ma/app/(marketing)/jobs/page.tsx
import Link from 'next/link';
async function getJobs() { /* ... */ return [{id: 'job-1', title: 'Analyste Financier', company: {name: 'Wafa Assurance'}, location: 'Casablanca'}]; }
export default async function JobsListPage() {
    const jobs = await getJobs();
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold">Offres d'Emploi</h1>
            {/* Filter UI would go here */}
            <ul className="mt-8 space-y-4">
                {jobs.map(job => <li key={job.id}><Link href={`/jobs/${job.id}`} className="block p-4 border rounded-lg">{job.title} at {job.company.name}</Link></li>)}
            </ul>
        </div>
    );
}

// dirham-ma/app/(marketing)/jobs/[id]/page.tsx
async function getJobById(id: string) { /* ... */ return {title: 'Analyste Financier', description: 'Description complète...', company: {name: 'Wafa Assurance'}}; }
export default async function JobDetailPage({ params }: { params: { id: string } }) {
    const job = await getJobById(params.id);
    return (
        <div className="container mx-auto px-4 py-12">
            <h1>{job.title}</h1><p>chez {job.company.name}</p><div className="prose mt-8">{job.description}</div>
            <button className="mt-8 rounded-md bg-blue-600 px-6 py-2 text-white">Postuler</button>
        </div>
    );
}