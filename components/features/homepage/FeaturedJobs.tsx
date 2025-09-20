// components/features/homepage/FeaturedJobs.tsx

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Job {
  id: string;
  title: string;
  company: { name: string; logo_url: string; };
  location: string;
  contract_type: 'CDI' | 'CDD' | 'Stage' | 'Freelance' | 'VIE';
}

interface FeaturedJobsProps {
    jobs: Job[];
}

export function FeaturedJobs({ jobs }: FeaturedJobsProps) {
  return (
    <section className="bg-white py-16 md:py-24 border-t">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900">Opportunités de Carrière</h2>
        <p className="mt-2 text-center text-lg text-gray-600 max-w-2xl mx-auto">
          Accédez aux meilleures offres d'emploi dans la finance, l'assurance et le conseil au Maroc et aux Émirats.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {jobs.map((job) => (
            <Link href={`/jobs/${job.id}`} key={job.id} className="group block h-full">
              <Card className="flex h-full flex-col transition-all duration-300 group-hover:border-blue-500 group-hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-gray-900 group-hover:text-blue-700">{job.title}</h3>
                    <Image src={job.company.logo_url} alt={`${job.company.name} logo`} width={40} height={40} className="rounded-md"/>
                  </div>
                  <p className="pt-1 text-sm text-gray-600">{job.company.name}</p>
                </CardHeader>
                <CardContent className="flex flex-grow flex-col justify-end">
                  <div className="space-y-2 text-sm text-gray-500">
                    <span>{job.location}</span>
                    <span className="inline-block w-fit rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-800">{job.contract_type}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild>
            <Link href="/jobs">
              Découvrir plus d'offres <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}