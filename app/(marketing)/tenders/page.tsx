// dirham-ma/app/(marketing)/tenders/page.tsx
async function getTenders() { /* ... */ return [{id: 'tend-1', title: 'Conseil en stratégie digitale'}]; }
export default async function TendersPage() {
    const tenders = await getTenders();
    return <div className="container mx-auto px-4 py-12"><h1>Appels d'Offres</h1>{/* ... Display tender list ... */}</div>;
}
