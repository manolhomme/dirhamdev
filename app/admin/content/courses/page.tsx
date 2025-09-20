// dirham-ma/app/(admin)/content/courses/page.tsx

import Link from 'next/link';
import { PlusCircle } from 'lucide-react';

// =================================================================================
// TYPES ET SIMULATION DE DONNÉES
// =================================================================================
interface Course {
    id: string;
    title: string;
    instructor: { name: string };
    difficulty: string;
    modules_count: number;
    lessons_count: number;
    is_active: boolean;
}

async function getCourses(page = 1, limit = 10): Promise<{ courses: Course[], total: number }> {
    return {
        courses: [
            { id: 'crs-1', title: 'Introduction à la Finance Islamique', instructor: { name: 'Dr. Fatima Zohra' }, difficulty: 'Débutant', modules_count: 5, lessons_count: 25, is_active: true },
            { id: 'crs-2', title: 'Analyse Financière Avancée', instructor: { name: 'Youssef Chennaoui' }, difficulty: 'Avancé', modules_count: 8, lessons_count: 40, is_active: true },
            { id: 'crs-3', title: 'Comprendre la Fintech', instructor: { name: 'Admin User' }, difficulty: 'Intermédiaire', modules_count: 6, lessons_count: 30, is_active: false },
        ],
        total: 3
    };
}


// =================================================================================
// PAGE LISTE DES COURS
// =================================================================================
export default async function CoursesListPage() {
    const { courses, total } = await getCourses();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Cours ({total})</h1>
                <Link href="/admin/content/courses/new">
                    <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 px-4 py-2">
                        <PlusCircle className="mr-2 h-4 w-4" /> Nouveau Cours
                    </button>
                </Link>
            </div>

            <div className="rounded-lg border bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 text-left font-semibold text-gray-600">Titre</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Instructeur</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Difficulté</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Modules/Leçons</th>
                                <th className="p-4 text-left font-semibold text-gray-600">Statut</th>
                                <th className="p-4 text-right font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {courses.map(course => (
                                <tr key={course.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium text-gray-900">{course.title}</td>
                                    <td className="p-4 text-gray-600">{course.instructor.name}</td>
                                    <td className="p-4 text-gray-600">{course.difficulty}</td>
                                    <td className="p-4 text-gray-600">{course.modules_count} / {course.lessons_count}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${course.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {course.is_active ? 'Actif' : 'Inactif'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <Link href={`/admin/content/courses/${course.id}/edit`} className="text-blue-600 hover:underline">
                                            Modifier
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}