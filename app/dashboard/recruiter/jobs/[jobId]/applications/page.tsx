// dirham-ma/app/(dashboard)/recruiter/jobs/[jobId]/applications/page.tsx

import Link from 'next/link';
import { Download } from 'lucide-react';
import { format } from 'date-fns';

async function getJobApplications(jobId: string) {
    return {
        jobTitle: 'Analyste Financier Senior',
        applications: [
            { id: 'app-1', candidateName: 'Leila Alaoui', appliedAt: '2024-05-20T11:00:00Z', cvUrl: '/cv/leila-alaoui.pdf', status: 'new' },
            { id: 'app-2', candidateName: 'Yassine Fassi', appliedAt: '2024-05-19T16:30:00Z', cvUrl: '/cv/yassine-fassi.pdf', status: 'in_review' },
            { id: 'app-3', candidateName: 'Amira Cherkaoui', appliedAt: '2024-05-18T09:00:00Z', cvUrl: '/cv/amira-cherkaoui.pdf', status: 'shortlisted' },
        ]
    };
}

export default async function JobApplicationsPage({ params }: { params: { jobId: string } }) {
    const { jobTitle, applications } = await getJobApplications(params.jobId);

    return (
        <div className="space-y-6">
            <div>
                 <Link href="/dashboard/recruiter/jobs" className="text-sm text-blue-600 hover:underline">&larr; Retour à mes offres</Link>
                 <h1 className="text-2xl font-bold mt-1">Candidatures pour "{jobTitle}"</h1>
            </div>
            <div className="rounded-lg border bg-white shadow-sm">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-left">
                        <tr>
                            <th className="p-4 font-semibold">Candidat</th>
                            <th className="p-4 font-semibold">Date</th>
                            <th className="p-4 font-semibold">CV</th>
                            <th className="p-4 font-semibold">Statut</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {applications.map(app => (
                             <tr key={app.id}>
                                <td className="p-4 font-medium">{app.candidateName}</td>
                                <td className="p-4 text-gray-500">{format(new Date(app.appliedAt), 'd MMM yyyy')}</td>
                                <td className="p-4">
                                    <a href={app.cvUrl} target="_blank" className="inline-flex items-center gap-2 text-blue-600 hover:underline">
                                        <Download className="h-4 w-4" /> Télécharger
                                    </a>
                                </td>
                                <td className="p-4">
                                    <select defaultValue={app.status} className="rounded-md border-gray-300 text-xs py-1">
                                        <option value="new">Nouveau</option>
                                        <option value="in_review">En revue</option>
                                        <option value="shortlisted">Présélectionné</option>
                                        <option value="interview">Entretien</option>
                                        <option value="rejected">Refusé</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}