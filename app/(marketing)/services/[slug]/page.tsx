// dirham-ma/app/(marketing)/services/[slug]/page.tsx
async function getProviderBySlug(slug: string) { /* ... */ return {company_name: 'Cabinet Naciri...', service_description: '...'}; }
export default async function ServiceDetailPage({ params }: { params: { slug: string } }) {
    const provider = await getProviderBySlug(params.slug);
    return <div className="container mx-auto px-4 py-12"><h1>{provider.company_name}</h1><p>{provider.service_description}</p></div>;
}