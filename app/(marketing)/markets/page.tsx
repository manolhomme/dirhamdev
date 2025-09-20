// dirham-ma/app/(marketing)/markets/page.tsx
async function getMarketIndices() { /* ... */ return [{symbol: 'MASI', name: 'Moroccan All Shares', value: '13,250.40', change: '+0.85%'}]; }
export default async function MarketsPage() {
    const indices = await getMarketIndices();
    return <div className="container mx-auto px-4 py-12"><h1>Données de Marché</h1>{/* ... Display indices ... */}</div>;
}
