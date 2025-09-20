// dirham-ma/app/(dashboard)/profile/career/page.tsx

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';

const ProfileTabs = () => { // Ce composant est dupliqué, idéalement il serait dans un layout
    const pathname = usePathname();
    return (
        <div className="border-b">
            <nav className="-mb-px flex space-x-6">
                <Link href="/dashboard/profile" className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${pathname === '/dashboard/profile' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                    Profil Public
                </Link>
                <Link href="/dashboard/profile/career" className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${pathname === '/dashboard/profile/career' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                    Parcours & Compétences
                </Link>
            </nav>
        </div>
    );
};


export default function CareerProfilePage() {
    const skills = ['Analyse Financière', 'Modélisation', 'VBA', 'Due Diligence'];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Mon Profil</h1>
            <ProfileTabs />
            <form className="space-y-8 max-w-2xl">
                 <div className="p-6 bg-white border rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">CV et Liens Professionnels</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium">URL du CV (PDF)</label>
                            <input type="url" placeholder="Lien vers votre CV hébergé (Google Drive, Dropbox...)" className="mt-1 w-full rounded-md border-gray-300" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Profil LinkedIn</label>
                            <input type="url" placeholder="https://linkedin.com/in/..." className="mt-1 w-full rounded-md border-gray-300" />
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-white border rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Compétences</h3>
                     <div className="flex flex-wrap gap-2">
                        {skills.map(skill => (
                            <span key={skill} className="flex items-center gap-1 bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                                {skill}
                                <button type="button" className="text-blue-500 hover:text-blue-700"><X className="w-3 h-3"/></button>
                            </span>
                        ))}
                    </div>
                    <div className="mt-4">
                        <label className="block text-sm font-medium">Ajouter une compétence</label>
                        <input type="text" placeholder="Ex: Finance de marché" className="mt-1 w-full rounded-md border-gray-300" />
                    </div>
                </div>

                 <div className="flex justify-end">
                    <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                        Enregistrer les modifications
                    </button>
                </div>
            </form>
        </div>
    );
}