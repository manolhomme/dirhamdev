// dirham-ma/app/(marketing)/courses/page.tsx

import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Formations en Finance | Dirham.ma',
    description: 'Développez vos compétences avec nos formations spécialisées sur la finance, la fintech et les marchés Maroc-EAU.',
};

async function getCourses() {
    return [
        { slug: 'introduction-finance-islamique', title: 'Introduction à la Finance Islamique', description: 'Maîtrisez les concepts fondamentaux de la finance participative.', cover_image_url: '/images/placeholders/course-1.jpg', difficulty: 'Débutant' },
        { slug: 'analyse-financiere-avancee', title: 'Analyse Financière Avancée', description: 'Techniques d\'évaluation d\'entreprise et de modélisation.', cover_image_url: '/images/placeholders/course-2.jpg', difficulty: 'Avancé' },
        { slug: 'comprendre-la-fintech', title: 'Comprendre la Fintech', description: 'Explorez l\'écosystème de l\'innovation financière.', cover_image_url: '/images/placeholders/news-1.jpg', difficulty: 'Intermédiaire' },
    ];
}

export default async function CoursesListPage() {
    const courses = await getCourses();
    
    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center">
                    <h1 className="text-4xl font-bold">Nos Formations</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">Montez en compétences sur les sujets clés de la finance entre le Maroc et les EAU.</p>
                </div>
                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {courses.map(course => (
                        <Link href={`/courses/${course.slug}`} key={course.slug} className="group block">
                            <div className="rounded-lg border bg-white shadow-sm overflow-hidden h-full flex flex-col transition-all duration-300 group-hover:shadow-xl">
                                <div className="relative h-48 w-full"><Image src={course.cover_image_url} alt={course.title} layout="fill" objectFit="cover" /></div>
                                <div className="p-6 flex-grow flex flex-col">
                                    <span className="text-xs font-semibold bg-blue-100 text-blue-800 px-2 py-1 rounded-full w-fit">{course.difficulty}</span>
                                    <h3 className="mt-3 text-lg font-bold group-hover:text-blue-700">{course.title}</h3>
                                    <p className="mt-2 text-sm text-gray-600 flex-grow">{course.description}</p>
                                    <div className="mt-4 text-sm font-semibold text-blue-600">Voir le programme &rarr;</div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}