// dirham-ma/app/(dashboard)/layout.tsx

import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { ReactNode } from 'react';
import { 
    LayoutDashboard,
    FileText,
    GraduationCap,
    MessageSquare,
    User,
    Settings,
    Briefcase,
    Building,
    LogOut,
    Bell
} from 'lucide-react';
import DashboardSidebar from './_components/sidebar'; // Création d'un composant client pour la sidebar

// =================================================================================
// SIMULATION D'AUTHENTIFICATION DE SESSION
// Dans une vraie application, cela viendrait de votre solution d'authentification
// =================================================================================
const getUserSession = async () => {
    // Simule la récupération de la session de l'utilisateur
    const isAuthenticated = true; // Mettre à false pour tester la redirection
    if (!isAuthenticated) {
        redirect('/sign-in');
    }
    
    // Le rôle de l'utilisateur déterminerait les liens affichés
    return {
        id: 'user-123',
        name: 'Ahmed Benali',
        email: 'ahmed.benali@email.com',
        avatarUrl: '/images/placeholders/avatar.png',
        role: 'candidate', // peut être 'candidate', 'recruiter', 'service_provider'
    };
};

// =================================================================================
// EN-TÊTE DU DASHBOARD
// =================================================================================
const DashboardHeader = ({ user }: { user: Awaited<ReturnType<typeof getUserSession>> }) => {
    return (
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-white px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            {/* Le menu mobile serait géré ici */}
            <div className="relative ml-auto flex-1 md:grow-0">
                {/* Espace pour une barre de recherche future */}
            </div>
            <Bell className="h-5 w-5 text-gray-600" />
            <div className="flex items-center gap-2">
                <Image src={user.avatarUrl} alt="Avatar" width={32} height={32} className="rounded-full" />
                <div className="hidden sm:flex flex-col items-end">
                    <span className="text-sm font-medium">{user.name}</span>
                    <span className="text-xs text-gray-500 capitalize">{user.role}</span>
                </div>
            </div>
             <button title="Déconnexion">
                <LogOut className="h-5 w-5 text-gray-600 hover:text-red-500" />
            </button>
        </header>
    );
};


// =================================================================================
// LAYOUT PRINCIPAL
// =================================================================================
export default async function DashboardLayout({ children }: { children: ReactNode }) {
    const user = await getUserSession();

    // Définition des liens de navigation en fonction du rôle
    const navLinks = {
        candidate: [
            { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { href: '/dashboard/applications', label: 'Mes Candidatures', icon: FileText },
            { href: '/dashboard/education/my-courses', label: 'Mes Formations', icon: GraduationCap },
            { href: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
            { href: '/dashboard/profile', label: 'Mon Profil', icon: User },
            { href: '/dashboard/settings', label: 'Paramètres', icon: Settings },
        ],
        recruiter: [
            { href: '/dashboard/recruiter/dashboard', label: 'Dashboard Recruteur', icon: LayoutDashboard },
            { href: '/dashboard/recruiter/jobs', label: 'Gérer les Offres', icon: Briefcase },
            { href: '/dashboard/recruiter/company', label: 'Profil Entreprise', icon: Building },
            { href: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
            { href: '/dashboard/settings', label: 'Paramètres', icon: Settings },
        ],
        // ... autres rôles
    };
    
    // Le layout est un composant serveur, mais la sidebar a besoin de 'usePathname' (hook client)
    // Nous la mettons donc dans son propre composant client
    return (
        <div className="flex min-h-screen w-full flex-col bg-gray-50">
            <DashboardSidebar links={navLinks[user.role as keyof typeof navLinks] || []} />
            <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
                <DashboardHeader user={user} />
                <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
                    {children}
                </main>
            </div>
        </div>
    );
}

// Nous créons un sous-dossier `_components` pour les composants spécifiques au layout
// Créez un fichier `dirham-ma/app/(dashboard)/_components/sidebar.tsx` avec ce contenu :
/*
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

interface NavLink {
    href: string;
    label: string;
    icon: React.ElementType;
}

export default function DashboardSidebar({ links }: { links: NavLink[] }) {
    const pathname = usePathname();

    return (
        <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-white sm:flex">
            <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
                <Link href="/" className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-blue-600 text-lg font-semibold text-white md:h-8 md:w-8 md:text-base">
                    <Image src="/images/logo-icon.svg" width={20} height={20} alt="Dirham.ma" />
                    <span className="sr-only">Dirham.ma</span>
                </Link>
                {links.map(({ href, label, icon: Icon }) => (
                    <Link
                        key={href}
                        href={href}
                        className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:h-8 md:w-8 
                            ${pathname === href
                                ? 'bg-gray-100 text-blue-600'
                                : 'text-gray-500 hover:text-gray-900'
                            }`
                        }
                    >
                        <Icon className="h-5 w-5" />
                        <span className="sr-only">{label}</span>
                    </Link>
                ))}
            </nav>
        </aside>
    );
}
*/