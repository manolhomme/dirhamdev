// components/shared/footer/index.tsx

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Linkedin, Twitter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="border-t bg-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Section Logo & Newsletter */}
          <div className="lg:col-span-4">
            <Image src="/images/logo.svg" alt="Dirham.ma Logo" width={140} height={35} />
            <p className="mt-4 text-sm text-gray-600">L'écosystème économique Maroc-Émirats.</p>
            <form className="mt-6">
              <label htmlFor="footer-email" className="block text-sm font-medium">Recevez "Le Brief du Matin"</label>
              <div className="mt-2 flex gap-2">
                <Input type="email" id="footer-email" placeholder="Votre email" />
                <Button type="submit">S'abonner</Button>
              </div>
            </form>
          </div>

          {/* Sections de liens */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-8 md:grid-cols-4">
            <div>
              <h3 className="font-semibold text-gray-900">Explorer</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link href="/jobs" className="text-gray-600 hover:text-gray-900">Carrières</Link></li>
                <li><Link href="/news" className="text-gray-600 hover:text-gray-900">Actualités</Link></li>
                <li><Link href="/tenders" className="text-gray-600 hover:text-gray-900">Appels d'offres</Link></li>
                <li><Link href="/markets" className="text-gray-600 hover:text-gray-900">Marchés</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">À Propos</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link href="/about" className="text-gray-600 hover:text-gray-900">Qui sommes-nous ?</Link></li>
                <li><Link href="/contact" className="text-gray-600 hover:text-gray-900">Contact</Link></li>
                <li><Link href="/pricing" className="text-gray-600 hover:text-gray-900">Nos offres</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Légal</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link href="/legal/terms-of-service" className="text-gray-600 hover:text-gray-900">Conditions</Link></li>
                <li><Link href="/legal/privacy-policy" className="text-gray-600 hover:text-gray-900">Confidentialité</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section finale */}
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
}