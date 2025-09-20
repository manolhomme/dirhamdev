// components/features/homepage/HeroSection.tsx

import Link from 'next/link';
import Image from 'next/image';
import { Briefcase, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative bg-gray-900 text-white py-20 md:py-32">
      <Image
        src="/images/hero-background.jpg"
        alt="Skyline de Dubaï et Casablanca"
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 opacity-20"
        priority
      />
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tighter">
          L'Écosystème Économique Maroc-Émirats.
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-gray-300">
          Votre plateforme de référence pour l'intelligence économique, les opportunités de carrière et les connexions d'affaires entre le Maroc et les EAU.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/jobs">
              <Briefcase className="mr-2 h-5 w-5" /> Explorer les Opportunités
            </Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/news">
              Lire nos Analyses <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}