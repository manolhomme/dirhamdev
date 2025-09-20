// dirham-ma/app/(admin)/management/companies/[id]/layout.tsx

'use client'; // Necessary for using usePathname hook

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';
import Image from 'next/image';

const CompanyNav = ({ companyId }: { companyId: string }) => {
    const pathname = usePathname();
    const basePath = `/admin/management/companies/${companyId}`;
    
    const navItems = [
        { href: `${basePath}/edit`, label: 'Profil' },
        { href: `${basePath}/financials`, label: 'Données Financières' },
        { href: `${basePath}/executives`, label: 'Dirigeants' },
    ];
    
    return (
        <nav className="border-b">
            <div className="flex space-x-4">
                {navItems.map(item => (
                    <Link key={item.href} href={item.href}
                          className={`px-3 py-2 text-sm font-medium rounded-t-md ${pathname === item.href ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                        {item.label}
                    </Link>
                ))}
            </div>
        </nav>
    );
};


export default function CompanyDetailLayout({ children, params }: { children: ReactNode, params: { id: string }}) {
    // Dans une vraie app, on fetcherait le nom de la compagnie ici.
    const companyName = "Attijariwafa Bank"; // Simulé
    const companyLogo = "/images/placeholders/attijari-logo.png"; // Simulé

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Image src={companyLogo} alt="Logo" width={48} height={48} className="rounded-md" />
                <div>
                    <h1 className="text-3xl font-bold">{companyName}</h1>
                    <Link href="/admin/management/companies" className="text-sm text-blue-600 hover:underline">&larr; Retour à la liste des entreprises</Link>
                </div>
            </div>
            <CompanyNav companyId={params.id} />
            <div className="mt-6">
                {children}
            </div>
        </div>
    );
}