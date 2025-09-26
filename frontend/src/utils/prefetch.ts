import { store } from '../store';
import { productsApi } from '../store/products/products.api';
import { categoriesApi } from '../store/categories/categories.api';

/**
 * Prefetch utilities for better performance
 */

// Prefetch product details on hover
export const prefetchProduct = (productId: number) => {
  store.dispatch(
    productsApi.util.prefetch('getProduct', productId, { force: false })
  );
};

// Prefetch category products
export const prefetchCategoryProducts = (category: string, limit = 30) => {
  store.dispatch(
    productsApi.util.prefetch('getProductsByCategory', { category, limit }, { force: false })
  );
};

// Prefetch search results
export const prefetchSearchResults = (query: string, limit = 30) => {
  store.dispatch(
    productsApi.util.prefetch('searchProducts', { q: query, limit }, { force: false })
  );
};

// Prefetch related products
export const prefetchRelatedProducts = (category: string, excludeId?: number) => {
  store.dispatch(
    productsApi.util.prefetch('prefetchRelatedProducts', { category, excludeId }, { force: false })
  );
};

// Prefetch categories
export const prefetchCategories = () => {
  store.dispatch(
    categoriesApi.util.prefetch('getCategories', undefined, { force: false })
  );
};

// Batch prefetch for homepage
export const prefetchHomepageData = () => {
  // Prefetch featured products
  store.dispatch(
    productsApi.util.prefetch('getProducts', { limit: 8, sortBy: 'rating', order: 'desc' }, { force: false })
  );
  
  // Prefetch categories
  prefetchCategories();
  
  // Prefetch popular categories
  const popularCategories = ['smartphones', 'laptops', 'fragrances', 'skincare'];
  popularCategories.forEach(category => {
    prefetchCategoryProducts(category, 4);
  });
};

// Invalidate cache when needed
export const invalidateProductCache = (productId?: number) => {
  if (productId) {
    store.dispatch(
      productsApi.util.invalidateTags([{ type: 'Product', id: productId }])
    );
  } else {
    store.dispatch(
      productsApi.util.invalidateTags(['Products'])
    );
  }
};

// Clear old cache entries
export const clearOldCache = () => {
  // Clear cache entries older than 30 minutes
  const thirtyMinutesAgo = Date.now() - 30 * 60 * 1000;
  
  store.dispatch(
    productsApi.util.resetApiState()
  );
};