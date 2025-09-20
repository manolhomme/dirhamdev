// dirham-ma/app/(marketing)/tenders/[id]/page.tsx
async function getTenderById(id: string) { /* ... */ return {title: 'Conseil...', description: '...'}; }
export default async function TenderDetailPage({ params }: { params: { id: string } }) {
    const tender = await getTenderById(params.id);
    return <div className="container mx-auto px-4 py-12"><h1>{tender.title}</h1><p>{tender.description}</p></div>;
}