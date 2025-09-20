// components/features/articles/ArticleCard.tsx

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image_url: string;
  category: { name: string; slug: string; };
  published_at: string;
}

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link href={`/news/${article.slug}`} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
        <div className="relative h-48 w-full">
          <Image src={article.image_url} alt={article.title} layout="fill" objectFit="cover" className="transition-transform duration-300 group-hover:scale-105"/>
        </div>
        <CardHeader>
          <span className="text-sm font-semibold text-blue-600">{article.category.name}</span>
          <h3 className="text-lg font-bold leading-snug text-gray-900 group-hover:text-blue-700">{article.title}</h3>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-gray-600">{article.excerpt}</p>
        </CardContent>
        <CardFooter>
          <span className="text-xs text-gray-500">
            {new Date(article.published_at).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}