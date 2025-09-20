// dirham-ma/app/(admin)/content/courses/[id]/edit/page.tsx

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';

interface CourseData {
    id: string;
    title: string;
    description: string;
    instructor_id: string;
    difficulty: string;
    cover_image_url: string;
}

async function getCourseById(id: string): Promise<CourseData | null> {
    console.log(`Récupération du cours ID: ${id}`);
    return {
        id: id,
        title: 'Introduction à la Finance Islamique',
        description: 'Un cours complet pour comprendre les principes...',
        instructor_id: 'uuid-instructor-123',
        difficulty: 'Débutant',
        cover_image_url: 'https://example.com/course.jpg',
    };
}

async function updateCourse(id: string, formData: FormData) {
    console.log(`Mise à jour du cours ${id}`, Object.fromEntries(formData.entries()));
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true };
}

export default function EditCoursePage() {
    const router = useRouter();
    const params = useParams();
    const courseId = params.id as string;
    
    const [course, setCourse] = useState<CourseData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (courseId) {
            getCourseById(courseId).then(data => {
                setCourse(data);
                setIsLoading(false);
            });
        }
    }, [courseId]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!course) return;

        setIsSubmitting(true);
        const result = await updateCourse(course.id, new FormData(event.currentTarget));

        if (result.success) {
            alert("Cours mis à jour !");
            router.push('/admin/content/courses');
        } else {
            alert("Erreur de mise à jour.");
            setIsSubmitting(false);
        }
    };
    
    if (isLoading) return <div>Chargement...</div>;
    if (!course) return <div>Cours non trouvé.</div>;

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Modifier le cours</h1>
                <div className="flex gap-2">
                    <Link href="/admin/content/courses">
                        <button type="button" className="px-4 py-2 text-sm font-medium bg-white border rounded-md hover:bg-gray-50">Annuler</button>
                    </Link>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-blue-300">
                        {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
                    </button>
                </div>
            </div>

            <div className="p-6 bg-white border rounded-lg shadow-sm space-y-6">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Titre du cours</label>
                    <input type="text" name="title" id="title" required defaultValue={course.title} className="w-full border-gray-300 rounded-md shadow-sm" />
                </div>
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea name="description" id="description" rows={5} defaultValue={course.description} className="w-full border-gray-300 rounded-md shadow-sm"></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="instructor_id" className="block text-sm font-medium text-gray-700 mb-1">ID de l'instructeur</label>
                        <input type="text" name="instructor_id" id="instructor_id" required defaultValue={course.instructor_id} className="w-full border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700 mb-1">Difficulté</label>
                        <select name="difficulty" id="difficulty" defaultValue={course.difficulty} className="w-full border-gray-300 rounded-md shadow-sm">
                            <option>Débutant</option>
                            <option>Intermédiaire</option>
                            <option>Avancé</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label htmlFor="cover_image_url" className="block text-sm font-medium text-gray-700 mb-1">URL de l'image de couverture</label>
                    <input type="url" name="cover_image_url" id="cover_image_url" defaultValue={course.cover_image_url} className="w-full border-gray-300 rounded-md shadow-sm" />
                </div>
            </div>
        </form>
    );
}