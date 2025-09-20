// dirham-ma/app/(admin)/content/courses/new/page.tsx

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

async function createCourse(formData: FormData) {
    console.log("Création du cours...", Object.fromEntries(formData.entries()));
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true };
}

export default function NewCoursePage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        const result = await createCourse(new FormData(event.currentTarget));
        if (result.success) {
            alert("Cours créé avec succès !");
            router.push('/admin/content/courses');
        } else {
            alert("Erreur lors de la création.");
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Créer un nouveau cours</h1>
                <div className="flex gap-2">
                    <Link href="/admin/content/courses">
                        <button type="button" className="px-4 py-2 text-sm font-medium bg-white border rounded-md hover:bg-gray-50">Annuler</button>
                    </Link>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-blue-300">
                        {isSubmitting ? 'Création...' : 'Créer le cours'}
                    </button>
                </div>
            </div>

            <div className="p-6 bg-white border rounded-lg shadow-sm space-y-6">
                 <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Titre du cours</label>
                    <input type="text" name="title" id="title" required className="w-full border-gray-300 rounded-md shadow-sm" />
                </div>
                 <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea name="description" id="description" rows={5} className="w-full border-gray-300 rounded-md shadow-sm"></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="instructor_id" className="block text-sm font-medium text-gray-700 mb-1">ID de l'instructeur</label>
                        <input type="text" name="instructor_id" id="instructor_id" placeholder="UUID de l'utilisateur" required className="w-full border-gray-300 rounded-md shadow-sm" />
                    </div>
                     <div>
                        <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700 mb-1">Difficulté</label>
                        <select name="difficulty" id="difficulty" className="w-full border-gray-300 rounded-md shadow-sm">
                            <option>Débutant</option>
                            <option>Intermédiaire</option>
                            <option>Avancé</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label htmlFor="cover_image_url" className="block text-sm font-medium text-gray-700 mb-1">URL de l'image de couverture</label>
                    <input type="url" name="cover_image_url" id="cover_image_url" placeholder="https://..." className="w-full border-gray-300 rounded-md shadow-sm" />
                </div>
            </div>
        </form>
    );
}