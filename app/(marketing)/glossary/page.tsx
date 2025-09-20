// dirham-ma/app/(marketing)/glossary/page.tsx
async function getGlossaryTerms() {
    return [
        { term: 'EBITDA', definition: 'Earnings Before Interest, Taxes, Depreciation, and Amortization...' },
        { term: 'Sukuk', definition: 'Certificat d\'investissement conforme à la Charia...' },
    ];
}
export default async function GlossaryPage() {
    const terms = await getGlossaryTerms();
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold">Glossaire Financier</h1>
            <div className="mt-8 space-y-6">
                {terms.map(term => (
                    <div key={term.term}><h2 className="text-xl font-semibold">{term.term}</h2><p className="mt-1 text-gray-600">{term.definition}</p></div>
                ))}
            </div>
        </div>
    );
}