// dirham-ma/app/(admin)/content/categories-tags/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { Trash2, Tag, Folder } from 'lucide-react';

// =================================================================================
// TYPES ET SIMULATION DE DONNÉES
// =================================================================================
interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    article_count: number;
}

interface Tag {
    id: string;
    name: string;
    slug: string;
    article_count: number;
}

// Mock API calls
const getCategories = async (): Promise<Category[]> => {
    return [
        { id: 'cat-1', name: 'Fusions & Acquisitions', slug: 'm-a', description: 'Toutes les actualités sur les M&A.', article_count: 12 },
        { id: 'cat-2', name: 'Finance Islamique', slug: 'islamic-finance', description: 'Analyse du marché participatif.', article_count: 8 },
        { id: 'cat-3', name: 'Fintech', slug: 'fintech', description: 'Innovations et technologies financières.', article_count: 21 },
    ];
};

const getTags = async (): Promise<Tag[]> => {
    return [
        { id: 'tag-1', name: 'Maroc', slug: 'maroc', article_count: 45 },
        { id: 'tag-2', name: 'EAU', slug: 'eau', article_count: 38 },
        { id: 'tag-3', name: 'Régulation', slug: 'regulation', article_count: 15 },
        { id: 'tag-4', name: 'Investissement', slug: 'investment', article_count: 25 },
    ];
};


// =================================================================================
// COMPOSANT RÉUTILISABLE POUR GÉRER UNE TAXONOMIE
// =================================================================================
const TaxonomyManager = ({ title, icon: Icon, items, onAdd, onDelete, fields }: {
    title: string;
    icon: React.ElementType;
    items: any[];
    onAdd: (data: any) => void;
    onDelete: (id: string) => void;
    fields: Array<{ name: string; label: string; type: 'text' | 'textarea' }>;
}) => {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
        onAdd(data);
        e.currentTarget.reset();
    };

    return (
        <div className="bg-white border rounded-lg shadow-sm">
            <div className="p-6 border-b">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Icon className="w-5 h-5" />
                    {title}
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3">
                <div className="md:col-span-2 p-6 border-r">
                    <ul className="space-y-2">
                        {items.map(item => (
                            <li key={item.id} className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50">
                                <div>
                                    <p className="font-medium">{item.name}</p>
                                    <p className="text-xs text-gray-500">/{item.slug}/ - {item.article_count} articles</p>
                                </div>
                                <button onClick={() => onDelete(item.id)} className="text-gray-400 hover:text-red-500">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="p-6">
                    <h3 className="font-semibold mb-4">Ajouter</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {fields.map(field => (
                             <div key={field.name}>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                                {field.type === 'textarea' ? (
                                    <textarea name={field.name} id={field.name} rows={3} className="w-full border-gray-300 rounded-md shadow-sm" />
                                ) : (
                                    <input type="text" name={field.name} id={field.name} required className="w-full border-gray-300 rounded-md shadow-sm" />
                                )}
                            </div>
                        ))}
                        <button type="submit" className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                            Ajouter
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};


// =================================================================================
// PAGE PRINCIPALE
// =================================================================================
export default function CategoriesTagsPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [tags, setTags] = useState<Tag[]>([]);

    useEffect(() => {
        getCategories().then(setCategories);
        getTags().then(setTags);
    }, []);

    const handleAddCategory = (data: any) => {
        alert(`Catégorie ajoutée (simulation): ${JSON.stringify(data)}`);
        // Idéalement, on mettrait à jour l'état ici après un appel API réussi
    };
     const handleDeleteCategory = (id: string) => {
        alert(`Catégorie supprimée (simulation): ${id}`);
    };
    const handleAddTag = (data: any) => {
        alert(`Tag ajouté (simulation): ${JSON.stringify(data)}`);
    };
     const handleDeleteTag = (id: string) => {
        alert(`Tag supprimé (simulation): ${id}`);
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Catégories & Tags</h1>
            <div className="space-y-8">
                 <TaxonomyManager
                    title="Gérer les Catégories"
                    icon={Folder}
                    items={categories}
                    onAdd={handleAddCategory}
                    onDelete={handleDeleteCategory}
                    fields={[
                        { name: 'name', label: 'Nom', type: 'text' },
                        { name: 'slug', label: 'Slug', type: 'text' },
                        { name: 'description', label: 'Description', type: 'textarea' },
                    ]}
                />
                 <TaxonomyManager
                    title="Gérer les Tags"
                    icon={Tag}
                    items={tags}
                    onAdd={handleAddTag}
                    onDelete={handleDeleteTag}
                    fields={[
                        { name: 'name', label: 'Nom', type: 'text' },
                        { name: 'slug', label: 'Slug', type: 'text' },
                    ]}
                />
            </div>
        </div>
    );
}