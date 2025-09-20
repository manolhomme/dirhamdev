// components/shared/navbar/index.tsx

'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button'; // Utilisation de notre composant Button

const navLinks = [
    { href: '/news', label: 'Actualités' },
    { href: '/jobs', label: 'Carrières' },
    { href: '/tenders', label: 'Appels d\'offres' },
    { href: '/markets', label: 'Marchés' },
    { href: '/companies', label: 'Entreprises' },
    { href: '/events', label: 'Événements' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <Image src="/images/logo.svg" alt="Dirham.ma Logo" width={140} height={35} priority />
        </Link>
        
        {/* Navigation Desktop */}
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-gray-600 transition-colors hover:text-gray-900',
                pathname === link.href ? 'text-gray-900 font-semibold' : ''
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Boutons d'action Desktop */}
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" asChild>
            <Link href="/sign-in">Connexion</Link>
          </Button>
          <Button asChild>
            <Link href="/sign-up">S'inscrire</Link>
          </Button>
        </div>
        
        {/* Bouton Menu Mobile */}
        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">Ouvrir le menu</span>
          </Button>
        </div>
      </div>
      
      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden">
          <div className="flex flex-col space-y-4 px-4 pb-6 pt-2">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'block rounded-md px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-100',
                   pathname === link.href ? 'bg-gray-100 text-gray-900' : ''
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t pt-4 flex items-center gap-3">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/sign-in" onClick={() => setIsOpen(false)}>Connexion</Link>
              </Button>
              <Button className="w-full" asChild>
                <Link href="/sign-up" onClick={() => setIsOpen(false)}>S'inscrire</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}