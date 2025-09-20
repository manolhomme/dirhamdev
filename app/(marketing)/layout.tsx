// dirham-ma/app/(marketing)/layout.tsx

import Link from 'next/link';
import Image from 'next/image';
import { ReactNode } from 'react';
import { Facebook, Linkedin, Twitter } from 'lucide-react';

// =================================================================================
// COMPOSANTS DE LAYOUT (Navbar & Footer)
// =================================================================================

const Navbar = () => {
    const navLinks = [
        { href: '/news', label: 'Actualités' },
        { href: '/jobs', label: 'Carrières' },
        { href: '/tenders', label: 'Appels d\'offres' },
        { href: '/markets', label: 'Marchés' },
        { href: '/companies', label: 'Entreprises' },
        { href: '/events', label: 'Événements' },
    ];
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-sm">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2">
                    <Image src="/images/logo.svg" alt="Dirham.ma Logo" width={140} height={35} priority />
                </Link>
                <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
                    {navLinks.map(link => (
                        <Link key={link.href} href={link.href} className="text-gray-600 transition-colors hover:text-gray-900">
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="flex items-center gap-3">
                    <Link href="/sign-in" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                        Connexion
                    </Link>
                    <Link href="/sign-up" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700">
                        S'inscrire
                    </Link>
                </div>
            </div>
        </header>
    );
};

const Footer = () => {
    return (
        <footer className="border-t bg-gray-100">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                    <div className="col-span-2 lg:col-span-1">
                        <Image src="/images/logo.svg" alt="Dirham.ma Logo" width={140} height={35} />
                        <p className="mt-4 text-sm text-gray-600">L'écosystème économique Maroc-Émirats.</p>
                    </div>
                    <div>
                        <h3 className="font-semibold">Explorer</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><Link href="/jobs" className="text-gray-600 hover:text-gray-900">Carrières</Link></li>
                            <li><Link href="/news" className="text-gray-600 hover:text-gray-900">Actualités</Link></li>
                            <li><Link href="/markets" className="text-gray-600 hover:text-gray-900">Marchés</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold">À Propos</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><Link href="/about" className="text-gray-600 hover:text-gray-900">Qui sommes-nous ?</Link></li>
                            <li><Link href="/contact" className="text-gray-600 hover:text-gray-900">Contact</Link></li>
                            <li><Link href="/pricing" className="text-gray-600 hover:text-gray-900">Nos offres</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold">Légal</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><Link href="/legal/terms-of-service" className="text-gray-600 hover:text-gray-900">Conditions</Link></li>
                            <li><Link href="/legal/privacy-policy" className="text-gray-600 hover:text-gray-900">Confidentialité</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 flex flex-col items-center justify-between border-t pt-8 sm:flex-row">
                    <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Dirham.ma. Tous droits réservés.</p>
                    <div className="mt-4 flex space-x-4 sm:mt-0">
                        <Link href="#"><Facebook className="h-5 w-5 text-gray-500 hover:text-gray-900" /></Link>
                        <Link href="#"><Linkedin className="h-5 w-5 text-gray-500 hover:text-gray-900" /></Link>
                        <Link href="#"><Twitter className="h-5 w-5 text-gray-500 hover:text-gray-900" /></Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

// =================================================================================
// LAYOUT PRINCIPAL
// =================================================================================
export default function MarketingLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}