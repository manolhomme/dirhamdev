// dirham-ma/app/(dashboard)/applications/page.tsx

import { format } from 'date-fns';

type ApplicationStatus = 'submitted' | 'viewed' | 'in_progress' | 'rejected' | 'hired';

async function getUserApplications() {
    return [
        { id: 'app-1', jobTitle: 'Analyste Financier Senior', companyName: 'Wafa Assurance', appliedAt: '2024-05-18T10:00:00Z', status: 'submitted' as ApplicationStatus },
        { id: 'app-2', jobTitle: 'Gestionnaire de Portefeuille', companyName: 'ADCB', appliedAt: '2024-05-15T14:20:00Z', status: 'viewed' as ApplicationStatus },
        { id: 'app-3', jobTitle: 'Consultant en Stratégie', companyName: 'PwC Middle East', appliedAt: '2024-05-12T09:00:00Z', status: 'in_progress' as ApplicationStatus },
        { id: 'app-4', jobTitle: 'Chef de Projet Fintech', companyName: 'Attijariwafa Bank', appliedAt: '2024-05-01T11:45:00Z', status: 'rejected' as ApplicationStatus },
    ];
}

const StatusBadge = ({ status }: { status: ApplicationStatus }) => {
    const styles = {
        submitted: 'bg-gray-100 text-gray-800',
        viewed: 'bg-blue-100 text-blue-800',
        in_progress: 'bg-yellow-100 text-yellow-800',
        rejected: 'bg-red-100 text-red-800',
        hired: 'bg-green-100 text-green-800',
    };
     const text = {
        submitted: 'Envoyée', viewed: 'Vue par le recruteur',
        in_progress: 'En cours', rejected: 'Refusée', hired: 'Acceptée'
    }
    return <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>{text[status]}</span>;
};


export default async function ApplicationsPage() {
    const applications = await getUserApplications();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Mes Candidatures</h1>
            <div className="rounded-lg border bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left font-semibold text-gray-600">Poste</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Entreprise</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Date de candidature</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Statut</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {applications.map(app => (
                                <tr key={app.id}>
                                    <td className="p-4 font-medium text-gray-900">{app.jobTitle}</td>
                                    <td className="p-4 text-gray-600">{app.companyName}</td>
                                    <td className="p-4 text-gray-600">{format(new Date(app.appliedAt), 'd MMMM yyyy')}</td>
                                    <td className="p-4"><StatusBadge status={app.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}