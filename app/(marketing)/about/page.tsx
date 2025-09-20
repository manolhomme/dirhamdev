// dirham-ma/app/(marketing)/about/page.tsx

import { Eye, Briefcase, Network, Users } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'À Propos de Dirham.ma',
  description: 'Découvrez notre mission, notre vision et les piliers de notre plateforme dédiée à l\'écosystème économique Maroc-Émirats.',
};

export default function AboutPage() {
    return (
        <>
            <div className="bg-gray-50 py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold">Notre Mission</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
                        Fournir une intelligence économique fiable, des opportunités professionnelles ciblées et des connexions d'affaires de premier plan pour dynamiser les échanges et les carrières entre le Maroc et les Émirats Arabes Unis.
                    </p>
                </div>
            </div>
            <div className="py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Nos Piliers Fondamentaux</h2>
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div className="p-6">
                            <Eye className="h-12 w-12 mx-auto text-blue-600" />
                            <h3 className="mt-4 text-xl font-semibold">L'Information (Le Savoir)</h3>
                            <p className="mt-2 text-gray-600">Des nouvelles et des analyses que l'on ne trouve nulle part ailleurs, spécifiquement axées sur les relations et les marchés Maroc-EAU.</p>
                        </div>
                        <div className="p-6">
                            <Briefcase className="h-12 w-12 mx-auto text-blue-600" />
                            <h3 className="mt-4 text-xl font-semibold">Les Opportunités (La Croissance)</h3>
                            <p className="mt-2 text-gray-600">Les meilleures offres d'emploi, appels d'offres et missions pour les talents et les entreprises du secteur.</p>
                        </div>
                        <div className="p-6">
                            <Network className="h-12 w-12 mx-auto text-blue-600" />
                            <h3 className="mt-4 text-xl font-semibold">Le Réseau (La Connexion)</h3>
                            <p className="mt-2 text-gray-600">Un annuaire et des services pour connecter les acteurs clés de l'écosystème.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}