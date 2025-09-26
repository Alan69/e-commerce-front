import { useEffect } from 'react';
import { useAppDispatch } from './useAppDispatch';
import { productsApi } from '../store/products/products.api';
import { categoriesApi } from '../store/categories/categories.api';

/**
 * Hook for managing cache lifecycle and optimization
 */
export const useCache = () => {
  const dispatch = useAppDispatch();

  // Clear old cache entries periodically
  useEffect(() => {
    const clearOldCache = () => {
      const now = Date.now();
      const oneHourAgo = now - 60 * 60 * 1000;

      // Clear products cache older than 1 hour
      dispatch(
        productsApi.util.selectInvalidatedBy(
          productsApi.util.selectCachedArgsForQuery('getProducts')
        )
      );
    };

    // Clear cache every 30 minutes
    const interval = setInterval(clearOldCache, 30 * 60 * 1000);

    return () => clearInterval(interval);
  }, [dispatch]);

  // Prefetch critical data on app start
  const prefetchCriticalData = () => {
    // Prefetch categories (needed for navigation)
    dispatch(
      categoriesApi.util.prefetch('getCategoryList', undefined, { force: false })
    );

    // Prefetch featured products for homepage
    dispatch(
      productsApi.util.prefetch(
        'getProducts',
        { limit: 8, sortBy: 'rating', order: 'desc' },
        { force: false }
      )
    );
  };

  // Invalidate specific cache entries
  const invalidateCache = {
    products: () => {
      dispatch(productsApi.util.invalidateTags(['Products']));
    },
    product: (id: number) => {
      dispatch(productsApi.util.invalidateTags([{ type: 'Product', id }]));
    },
    categories: () => {
      dispatch(categoriesApi.util.invalidateTags(['Categories']));
    },
    search: (query: string) => {
      dispatch(productsApi.util.invalidateTags([{ type: 'SearchResults', id: query }]));
    },
    categoryProducts: (category: string) => {
      dispatch(productsApi.util.invalidateTags([{ type: 'CategoryProducts', id: category }]));
    },
  };

  // Get cache statistics
  const getCacheStats = () => {
    const state = productsApi.endpoints.getProducts.select({})(
      // @ts-ignore - accessing internal state for debugging
      { [productsApi.reducerPath]: productsApi.getSelectors().selectAll }
    );

    return {
      productsCache: Object.keys(state || {}).length,
      // Add more cache stats as needed
    };
  };

  return {
    prefetchCriticalData,
    invalidateCache,
    getCacheStats,
  };
};

// Hook for app-level cache management
export const useAppCache = () => {
  const { prefetchCriticalData } = useCache();

  useEffect(() => {
    // Prefetch critical data when app loads
    prefetchCriticalData();
  }, [prefetchCriticalData]);
};