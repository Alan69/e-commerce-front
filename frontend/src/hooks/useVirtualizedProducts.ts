import { useState, useEffect, useCallback, useMemo } from 'react';
import { DummyProduct } from '../types';
import { useGetProductsQuery, useLazyGetProductsQuery } from '../store/products/products.api';

interface UseVirtualizedProductsOptions {
  initialLimit?: number;
  batchSize?: number;
  enableVirtualization?: boolean;
  virtualizationThreshold?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  category?: string;
  searchQuery?: string;
}

interface UseVirtualizedProductsReturn {
  products: DummyProduct[];
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => void;
  reset: () => void;
  shouldVirtualize: boolean;
  totalCount: number;
  currentPage: number;
}

export const useVirtualizedProducts = (
  options: UseVirtualizedProductsOptions = {}
): UseVirtualizedProductsReturn => {
  const {
    initialLimit = 20,
    batchSize = 20,
    enableVirtualization = true,
    virtualizationThreshold = 50,
    sortBy,
    order = 'asc',
    category,
    searchQuery,
  } = options;

  const [allProducts, setAllProducts] = useState<DummyProduct[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  // Use lazy query for loading more data
  const [fetchProducts, { isLoading, error }] = useLazyGetProductsQuery();

  // Load initial data
  const { data: initialData, isLoading: initialLoading } = useGetProductsQuery(
    {
      limit: initialLimit,
      skip: 0,
      sortBy,
      order,
    },
    {
      skip: !!category || !!searchQuery, // Skip if we have category or search
    }
  );

  // Initialize with first batch
  useEffect(() => {
    if (initialData && allProducts.length === 0) {
      setAllProducts(initialData.products);
      setTotalCount(initialData.total);
      setHasMore(initialData.products.length < initialData.total);
      setCurrentPage(1);
    }
  }, [initialData, allProducts.length]);

  // Load more products
  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    const skip = currentPage * batchSize;

    try {
      const result = await fetchProducts({
        limit: batchSize,
        skip,
        sortBy,
        order,
      }).unwrap();

      setAllProducts(prev => {
        // Avoid duplicates
        const existingIds = new Set(prev.map(p => p.id));
        const newProducts = result.products.filter(p => !existingIds.has(p.id));
        return [...prev, ...newProducts];
      });

      setCurrentPage(prev => prev + 1);
      setHasMore(skip + result.products.length < result.total);
      setTotalCount(result.total);
    } catch (err) {
      console.error('Failed to load more products:', err);
    }
  }, [fetchProducts, currentPage, batchSize, sortBy, order, isLoading, hasMore]);

  // Reset function
  const reset = useCallback(() => {
    setAllProducts([]);
    setCurrentPage(0);
    setHasMore(true);
    setTotalCount(0);
  }, []);

  // Determine if virtualization should be used
  const shouldVirtualize = useMemo(() => {
    return enableVirtualization && allProducts.length >= virtualizationThreshold;
  }, [enableVirtualization, allProducts.length, virtualizationThreshold]);

  // Error handling
  const errorMessage = useMemo(() => {
    if (error) {
      if ('status' in error) {
        return `Error ${error.status}: Failed to load products`;
      }
      return error.message || 'Failed to load products';
    }
    return null;
  }, [error]);

  return {
    products: allProducts,
    isLoading: initialLoading || isLoading,
    error: errorMessage,
    hasMore,
    loadMore,
    reset,
    shouldVirtualize,
    totalCount,
    currentPage,
  };
};

// Hook for category-specific virtualized products
export const useVirtualizedCategoryProducts = (
  category: string,
  options: Omit<UseVirtualizedProductsOptions, 'category'> = {}
) => {
  return useVirtualizedProducts({
    ...options,
    category,
  });
};

// Hook for search results with virtualization
export const useVirtualizedSearchProducts = (
  searchQuery: string,
  options: Omit<UseVirtualizedProductsOptions, 'searchQuery'> = {}
) => {
  return useVirtualizedProducts({
    ...options,
    searchQuery,
  });
};