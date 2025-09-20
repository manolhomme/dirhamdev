// hooks/use-infinite-query.ts
'use client'

import { useState, useCallback } from 'react';

type FetcherFunction<T> = (page: number, limit: number) => Promise<{ data: T[], hasMore: boolean }>;

interface UseInfiniteQueryProps<T> {
  fetcher: FetcherFunction<T>;
  limit?: number;
}

export function useInfiniteQuery<T>({
  fetcher,
  limit = 10,
}: UseInfiniteQueryProps<T>) {
  const [data, setData] = useState<T[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    setError(null);
    
    try {
      const result = await fetcher(page, limit);
      setData(prevData => [...prevData, ...result.data]);
      setHasMore(result.hasMore);
      setPage(prevPage => prevPage + 1);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, hasMore, page, limit, fetcher]);

  return { data, isLoading, hasMore, error, loadMore };
}