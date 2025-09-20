// dirham-ma/app/(dashboard)/education/my-courses/page.tsx

import Image from 'next/image';
import Link from 'next/link';

async function getUserCourses() {
    return [
        { id: 'crs-1', title: 'Introduction à la Finance Islamique', instructor: 'Dr. Fatima Zohra', coverImageUrl: '/images/placeholders/course-1.jpg', progress: 75 },
        { id: 'crs-2', title: 'Comprendre la Fintech', instructor: 'Admin User', coverImageUrl: '/images/placeholders/course-2.jpg', progress: 20 },
    ];
}

const CourseCard = ({ course }: { course: Awaited<ReturnType<typeof getUserCourses>>[0] }) => (
    <div className="rounded-lg border bg-white shadow-sm overflow-hidden group">
        <div className="relative h-40 w-full">
            <Image src={course.coverImageUrl} alt={course.title} layout="fill" objectFit="cover" />
        </div>
        <div className="p-4 space-y-3">
            <h3 className="font-semibold group-hover:text-blue-600">{course.title}</h3>
            <p className="text-sm text-gray-500">Par {course.instructor}</p>
            <div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
                </div>
                <p className="text-xs text-right text-gray-500 mt-1">{course.progress}% complété</p>
            </div>
            <Link href={`/courses/${course.id}`} className="block w-full text-center mt-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700">
                Continuer
            </Link>
        </div>
    </div>
);


export default async function MyCoursesPage() {
    const courses = await getUserCourses();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Mes Formations</h1>
            {courses.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {courses.map(course => <CourseCard key={course.id} course={course} />)}
                </div>
            ) : (
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <h3 className="text-lg font-medium">Vous n'êtes inscrit à aucune formation.</h3>
                    <p className="mt-1 text-sm text-gray-500">Développez vos compétences dès maintenant.</p>
                    <Link href="/courses" className="mt-4 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700">
                        Explorer les formations
                    </Link>
                </div>
            )}
        </div>
    );
}