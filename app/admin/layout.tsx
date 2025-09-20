// dirham-ma/app/(admin)/layout.tsx

import Link from 'next/link';
import { redirect } from 'next/navigation';
import { 
    LayoutDashboard, 
    Newspaper, 
    Users, 
    Building, 
    Briefcase, 
    Landmark,
    DollarSign,
    Settings,
    Bell,
    LogOut,
    Menu, // For mobile
} from 'lucide-react';
import { ReactNode } from 'react';

// =================================================================================
// SIMULATION D'AUTHENTIFICATION & DE SESSION
// Dans une vraie application, cela proviendrait de votre solution d'authentification (NextAuth, Clerk, etc.)
// =================================================================================
const checkAdminAuth = async () => {
    // Simule la vérification d'un cookie ou d'une session
    const isAuthenticated = true; // Changez à false pour tester la redirection
    const userRole = 'admin'; // Peut être 'admin' ou 'editor'

    if (!isAuthenticated || !['admin', 'editor'].includes(userRole)) {
        redirect('/sign-in'); // Redirige vers la page de connexion si non autorisé
    }

    return {
        name: 'Admin User',
        email: 'admin@dirham.ma',
        avatarUrl: '/images/placeholders/avatar.png',
        role: userRole,
    };
};

// =================================================================================
// COMPOSANT SIDEBAR
// =================================================================================
const AdminSidebar = () => {
    // Dans une vraie app, le 'pathname' serait utilisé pour mettre en surbrillance le lien actif
    const navItems = [
        { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
        { 
            label: 'Contenu',
            items: [
                { href: '/admin/content/articles', icon: Newspaper, label: 'Articles' },
                // ... Autres liens de contenu (events, courses, etc.)
            ]
        },
        { 
            label: 'Gestion',
            items: [
                { href: '/admin/management/users', icon: Users, label: 'Utilisateurs' },
                { href: '/admin/management/companies', icon: Building, label: 'Entreprises' },
                { href: '/admin/management/tenders', icon: Briefcase, label: 'Appels d\'offres' },
            ]
        },
        { 
            label: 'Monétisation',
            items: [
                { href: '/admin/monetization/subscription-plans', icon: Landmark, label: 'Abonnements' },
                { href: '/admin/monetization/payments', icon: DollarSign, label: 'Paiements' },
            ]
        },
        { href: '/admin/settings', icon: Settings, label: 'Paramètres', separator: true },
    ];

    return (
        <aside className="hidden lg:flex w-64 flex-col border-r bg-gray-100">
            <div className="flex h-16 items-center border-b px-6">
                <Link href="/admin" className="text-xl font-bold text-blue-700">Dirham.ma</Link>
                <span className="ml-2 rounded-md bg-gray-200 px-2 py-0.5 text-sm font-semibold text-gray-600">Admin</span>
            </div>
            <nav className="flex-1 overflow-y-auto p-4">
                <ul className="space-y-1">
                    {navItems.map((item, index) => (
                        item.href ? (
                            <li key={index}>
                                {item.separator && <div className="my-2 border-t"></div>}
                                <Link href={item.href} className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600 transition-all hover:bg-gray-200 hover:text-gray-900">
                                    <item.icon className="h-4 w-4" />
                                    {item.label}
                                </Link>
                            </li>
                        ) : (
                            <li key={index}>
                                <h4 className="px-3 py-2 text-xs font-semibold uppercase text-gray-500 tracking-wider">{item.label}</h4>
                                <ul className="space-y-1 ml-2">
                                    {item.items?.map((subItem, subIndex) => (
                                        <li key={subIndex}>
                                            <Link href={subItem.href} className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600 transition-all hover:bg-gray-200 hover:text-gray-900">
                                                 <subItem.icon className="h-4 w-4" />
                                                 {subItem.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        )
                    ))}
                </ul>
            </nav>
        </aside>
    );
};


// =================================================================================
// LAYOUT PRINCIPAL
// =================================================================================
export default async function AdminLayout({ children }: { children: ReactNode }) {
    const user = await checkAdminAuth();

    return (
        <div className="flex min-h-screen w-full bg-gray-50">
            <AdminSidebar />
            <div className="flex flex-1 flex-col">
                <header className="flex h-16 items-center justify-between border-b bg-white px-6 lg:justify-end">
                    <button className="lg:hidden">
                        <Menu className="h-6 w-6" />
                    </button>
                    <div className="flex items-center gap-4">
                        <Bell className="h-5 w-5 text-gray-600" />
                        <div className="flex items-center gap-2">
                            <img src={user.avatarUrl} alt="Avatar" className="h-8 w-8 rounded-full" />
                            <div>
                                <p className="text-sm font-medium">{user.name}</p>
                                <p className="text-xs text-gray-500">{user.role}</p>
                            </div>
                        </div>
                        <button title="Déconnexion">
                           <LogOut className="h-5 w-5 text-gray-600 hover:text-red-500" />
                        </button>
                    </div>
                </header>
                <main className="flex-1 p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}