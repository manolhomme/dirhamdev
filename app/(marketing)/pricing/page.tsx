// dirham-ma/app/(marketing)/pricing/page.tsx
export default function PricingPage() {
    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-4xl font-bold">Nos Offres</h1>
            <div className="mt-12 grid md:grid-cols-3 gap-8">
                <div className="p-8 border rounded-lg"><h2>Freemium</h2><p>Accès limité</p></div>
                <div className="p-8 border-2 border-blue-600 rounded-lg"><h2>Premium</h2><p>15€/mois</p></div>
                <div className="p-8 border rounded-lg"><h2>Corporate</h2><p>Contactez-nous</p></div>
            </div>
        </div>
    );
}