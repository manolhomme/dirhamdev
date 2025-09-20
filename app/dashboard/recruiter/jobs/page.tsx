// dirham-ma/app/(dashboard)/recruiter/jobs/page.tsx

import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { format } from 'date-fns';

async function getPostedJobs() {
    return [
        { id: 'job-123', title: 'Analyste Financier Senior', status: 'open', applicationsCount: 25, postedAt: '2024-05-10T10:00:00Z' },
        { id: 'job-124', title: 'Chef de Projet Fintech', status: 'open', applicationsCount: 42, postedAt: '2024-05-08T15:00:00Z' },
        { id: 'job-120', title: 'Contrôleur de Gestion', status: 'closed', applicationsCount: 78, postedAt: '2024-04-15T09:00:00Z' },
    ];
}

export default async function RecruiterJobsPage() {
    const jobs = await getPostedJobs();
    
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Mes Offres d'Emploi</h1>
                <Link href="/dashboard/recruiter/post-job" className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                    <PlusCircle className="h-4 w-4" /> Publier une offre
                </Link>
            </div>
            <div className="rounded-lg border bg-white shadow-sm">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-left">
                        <tr>
                            <th className="p-4 font-semibold">Poste</th>
                            <th className="p-4 font-semibold">Statut</th>
                            <th className="p-4 font-semibold">Candidatures</th>
                            <th className="p-4 font-semibold">Date de publication</th>
                            <th className="p-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {jobs.map(job => (
                            <tr key={job.id}>
                                <td className="p-4 font-medium">{job.title}</td>
                                <td className="p-4"><span className={`capitalize px-2 py-1 text-xs font-medium rounded-full ${job.status === 'open' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{job.status}</span></td>
                                <td className="p-4">
                                    <Link href={`/dashboard/recruiter/jobs/${job.id}/applications`} className="text-blue-600 hover:underline">
                                        {job.applicationsCount}
                                    </Link>
                                </td>
                                <td className="p-4 text-gray-500">{format(new Date(job.postedAt), 'd MMMM yyyy')}</td>
                                <td className="p-4 text-right">
                                    <Link href={`/dashboard/recruiter/jobs/${job.id}/edit`} className="text-gray-500 hover:text-gray-900">
                                        Modifier
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}