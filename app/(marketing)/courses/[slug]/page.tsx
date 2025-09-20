// dirham-ma/app/(marketing)/courses/[slug]/page.tsx

import { CheckCircle } from 'lucide-react';

async function getCourseBySlug(slug: string) {
    return {
        title: 'Introduction à la Finance Islamique',
        description: 'Ce cours complet vous guide à travers les principes, les produits et les pratiques de la finance islamique, avec un focus sur les marchés marocain et émirati.',
        instructor: { name: 'Dr. Fatima Zohra', title: 'Experte en Finance Participative' },
        modules: [
            { title: 'Module 1: Fondamentaux de la Charia', lessons: ['Principes éthiques', 'Sources du droit musulman', 'Interdictions (Riba, Gharar)'] },
            { title: 'Module 2: Produits et Contrats', lessons: ['Mourabaha', 'Ijara', 'Moudaraba', 'Sukuk'] },
        ]
    };
}

export default async function CourseDetailPage({ params }: { params: { slug: string } }) {
    const course = await getCourseBySlug(params.slug);

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                    <h1 className="text-4xl font-bold">{course.title}</h1>
                    <p className="mt-4 text-lg text-gray-600">{course.description}</p>
                    <div className="mt-8">
                        <h2 className="text-2xl font-bold">Programme du cours</h2>
                        <div className="mt-6 space-y-4">
                            {course.modules.map(module => (
                                <div key={module.title} className="border rounded-lg p-4">
                                    <h3 className="font-semibold">{module.title}</h3>
                                    <ul className="mt-2 space-y-1">
                                        {module.lessons.map(lesson => <li key={lesson} className="flex items-center gap-2 text-sm text-gray-600"><CheckCircle className="h-4 w-4 text-green-500"/>{lesson}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-1">
                    <div className="sticky top-24 p-6 bg-gray-50 border rounded-lg">
                        <p className="font-semibold">Instructeur</p>
                        <p className="mt-2 text-lg font-bold">{course.instructor.name}</p>
                        <p className="text-sm text-gray-500">{course.instructor.title}</p>
                        <button className="mt-6 w-full rounded-md bg-blue-600 py-3 text-white font-semibold hover:bg-blue-700">S'inscrire à la formation</button>
                    </div>
                </div>
            </div>
        </div>
    );
}