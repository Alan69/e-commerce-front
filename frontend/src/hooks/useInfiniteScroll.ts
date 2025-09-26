import { useState, useEffect, useCallback, useRef } from 'react';

interface UseInfiniteScrollOptions {
  threshold?: number;
  rootMargin?: string;
  enabled?: boolean;
}

interface UseInfiniteScrollReturn {
  isFetching: boolean;
  setIsFetching: (fetching: boolean) => void;
  lastElementRef: (node: HTMLElement | null) => void;
}

export const useInfiniteScroll = (
  fetchMore: () => void | Promise<void>,
  hasMore: boolean,
  options: UseInfiniteScrollOptions = {}
): UseInfiniteScrollReturn => {
  const {
    threshold = 1.0,
    rootMargin = '100px',
    enabled = true,
  } = options;

  const [isFetching, setIsFetching] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);

  const lastElementRef = useCallback(
    (node: HTMLElement | null) => {
      if (isFetching || !enabled || !hasMore) return;
      
      if (observer.current) observer.current.disconnect();
      
      observer.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore && !isFetching) {
            setIsFetching(true);
            Promise.resolve(fetchMore()).finally(() => {
              setIsFetching(false);
            });
          }
        },
        {
          threshold,
          rootMargin,
        }
      );
      
      if (node) observer.current.observe(node);
    },
    [fetchMore, hasMore, isFetching, enabled, threshold, rootMargin]
  );

  useEffect(() => {
    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, []);

  return {
    isFetching,
    setIsFetching,
    lastElementRef,
  };
};

// Hook for infinite scroll with pagination
export const useInfiniteQuery = <T>(
  queryFn: (page: number, limit: number) => Promise<{ data: T[]; hasMore: boolean; total: number }>,
  limit: number = 20
) => {
  const [data, setData] = useState<T[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await queryFn(page, limit);
      
      setData(prev => [...prev, ...result.data]);
      setHasMore(result.hasMore);
      setPage(prev => prev + 1);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setIsLoading(false);
    }
  }, [queryFn, page, limit, isLoading, hasMore]);

  const reset = useCallback(() => {
    setData([]);
    setPage(0);
    setHasMore(true);
    setError(null);
  }, []);

  const { isFetching, lastElementRef } = useInfiniteScroll(
    fetchMore,
    hasMore,
    { enabled: !isLoading }
  );

  // Initial fetch
  useEffect(() => {
    if (data.length === 0 && !isLoading) {
      fetchMore();
    }
  }, []);

  return {
    data,
    hasMore,
    isLoading: isLoading || isFetching,
    error,
    fetchMore,
    reset,
    lastElementRef,
  };
};