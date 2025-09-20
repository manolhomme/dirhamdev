// dirham-ma/app/(dashboard)/profile/page.tsx

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ProfileTabs = () => {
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

export default function ProfilePage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Mon Profil</h1>
            <ProfileTabs />
            <form className="space-y-8 max-w-2xl">
                <div className="p-6 bg-white border rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Informations Personnelles</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium">Prénom</label>
                            <input type="text" defaultValue="Ahmed" className="mt-1 w-full rounded-md border-gray-300" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium">Nom</label>
                            <input type="text" defaultValue="Benali" className="mt-1 w-full rounded-md border-gray-300" />
                        </div>
                    </div>
                    <div className="mt-6">
                        <label className="block text-sm font-medium">Titre / Headline</label>
                        <input type="text" placeholder="Ex: Analyste Financier | Spécialiste M&A" className="mt-1 w-full rounded-md border-gray-300" />
                        <p className="mt-1 text-xs text-gray-500">Votre titre professionnel. Apparaîtra sous votre nom.</p>
                    </div>
                    <div className="mt-6">
                        <label className="block text-sm font-medium">Bio</label>
                        <textarea rows={4} placeholder="Parlez un peu de vous..." className="mt-1 w-full rounded-md border-gray-300"></textarea>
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