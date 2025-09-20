// dirham-ma/app/(dashboard)/recruiter/jobs/[jobId]/edit/page.tsx

'use client';

import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

// Simuler la récupération des données de l'offre
async function getJobData(jobId: string) {
    return {
        title: 'Analyste Financier Senior',
        description: 'Description détaillée du poste d\'analyste...',
        location: 'Casablanca, Maroc',
        contract_type: 'CDI'
    };
}

export default function EditJobPage() {
    const router = useRouter();
    const params = useParams();
    const jobId = params.jobId as string;

    const [job, setJob] = useState<any>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (jobId) getJobData(jobId).then(setJob);
    }, [jobId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(res => setTimeout(res, 1000));
        alert('Offre mise à jour !');
        router.push('/dashboard/recruiter/jobs');
    };

    if (!job) return <div>Chargement de l'offre...</div>;

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
             <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Modifier l'offre</h1>
                <div className="flex gap-2">
                    <Link href="/dashboard/recruiter/jobs"><button type="button" className="px-4 py-2 text-sm font-medium bg-white border rounded-md">Annuler</button></Link>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md disabled:bg-blue-300">
                        {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
                    </button>
                </div>
            </div>
            <div className="p-6 bg-white border rounded-lg space-y-6">
                <div>
                    <label className="block text-sm font-medium">Titre du poste</label>
                    <input type="text" name="title" defaultValue={job.title} required className="mt-1 w-full rounded-md border-gray-300" />
                </div>
                 <div>
                    <label className="block text-sm font-medium">Description complète</label>
                    <textarea name="description" rows={10} defaultValue={job.description} required className="mt-1 w-full rounded-md border-gray-300"></textarea>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium">Lieu</label>
                        <input type="text" name="location" defaultValue={job.location} required className="mt-1 w-full rounded-md border-gray-300" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium">Type de contrat</label>
                        <select name="contract_type" defaultValue={job.contract_type} className="mt-1 w-full rounded-md border-gray-300">
                            <option>CDI</option><option>CDD</option><option>Stage</option><option>Freelance</option><option>VIE</option>
                        </select>
                    </div>
                </div>
            </div>
        </form>
    );
}