import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FilterState, DEFAULT_FILTER_STATE, DummyProduct, STORAGE_KEYS } from '../types';

interface UseFiltersOptions {
  syncWithUrl?: boolean;
  persistFilters?: boolean;
  defaultFilters?: Partial<FilterState>;
}

interface FiltersState {
  filters: FilterState;
  activeFiltersCount: number;
  hasActiveFilters: boolean;
}

interface FiltersActions {
  setFilters: (filters: FilterState) => void;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  clearFilter: (key: keyof FilterState) => void;
  applyFilters: (products: DummyProduct[]) => DummyProduct[];
  getFilteredCount: (products: DummyProduct[]) => number;
}

export const useFilters = (options: UseFiltersOptions = {}): [FiltersState, FiltersActions] => {
  const {
    syncWithUrl = true,
    persistFilters = false,
    defaultFilters = {}
  } = options;

  const [searchParams, setSearchParams] = useSearchParams();

  // Initialize filters from URL, localStorage, or defaults
  const [filters, setFiltersState] = useState<FilterState>(() => {
    const initialFilters = { ...DEFAULT_FILTER_STATE, ...defaultFilters };

    if (syncWithUrl) {
      // Parse filters from URL
      const category = searchParams.get('category');
      const minPrice = searchParams.get('minPrice');
      const maxPrice = searchParams.get('maxPrice');
      const rating = searchParams.get('rating');
      const brand = searchParams.get('brand');
      const sortBy = searchParams.get('sortBy') as FilterState['sortBy'];
      const order = searchParams.get('order') as FilterState['order'];

      if (category) initialFilters.category = category;
      if (minPrice && maxPrice) {
        initialFilters.priceRange = [parseInt(minPrice), parseInt(maxPrice)];
      }
      if (rating) initialFilters.rating = parseInt(rating);
      if (brand) initialFilters.brand = brand;
      if (sortBy) initialFilters.sortBy = sortBy;
      if (order) initialFilters.order = order;

      return initialFilters;
    }

    if (persistFilters) {
      // Load from localStorage
      const savedFilters = localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
      if (savedFilters) {
        try {
          const parsed = JSON.parse(savedFilters);
          return { ...initialFilters, ...parsed.filters };
        } catch (error) {
          console.error('Failed to parse saved filters:', error);
        }
      }
    }

    return initialFilters;
  });

  // Update URL when filters change
  useEffect(() => {
    if (!syncWithUrl) return;

    const newParams = new URLSearchParams(searchParams);

    // Update filter params
    if (filters.category) {
      newParams.set('category', filters.category);
    } else {
      newParams.delete('category');
    }

    if (filters.priceRange) {
      newParams.set('minPrice', filters.priceRange[0].toString());
      newParams.set('maxPrice', filters.priceRange[1].toString());
    } else {
      newParams.delete('minPrice');
      newParams.delete('maxPrice');
    }

    if (filters.rating) {
      newParams.set('rating', filters.rating.toString());
    } else {
      newParams.delete('rating');
    }

    if (filters.brand) {
      newParams.set('brand', filters.brand);
    } else {
      newParams.delete('brand');
    }

    if (filters.sortBy && filters.sortBy !== DEFAULT_FILTER_STATE.sortBy) {
      newParams.set('sortBy', filters.sortBy);
    } else {
      newParams.delete('sortBy');
    }

    if (filters.order && filters.order !== DEFAULT_FILTER_STATE.order) {
      newParams.set('order', filters.order);
    } else {
      newParams.delete('order');
    }

    // Only update if params actually changed
    const currentParams = searchParams.toString();
    const newParamsString = newParams.toString();
    if (currentParams !== newParamsString) {
      setSearchParams(newParams, { replace: true });
    }
  }, [filters, searchParams, setSearchParams, syncWithUrl]);

  // Save to localStorage when filters change
  useEffect(() => {
    if (!persistFilters) return;

    const preferences = {
      filters,
      timestamp: Date.now()
    };

    localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(preferences));
  }, [filters, persistFilters]);

  // Set filters
  const setFilters = useCallback((newFilters: FilterState) => {
    setFiltersState(newFilters);
  }, []);

  // Update single filter
  const updateFilter = useCallback(<K extends keyof FilterState>(
    key: K, 
    value: FilterState[K]
  ) => {
    setFiltersState(prev => ({
      ...prev,
      [key]: value
    }));
  }, []);

  // Reset filters
  const resetFilters = useCallback(() => {
    const resetState = { ...DEFAULT_FILTER_STATE, ...defaultFilters };
    setFiltersState(resetState);
  }, [defaultFilters]);

  // Clear specific filter
  const clearFilter = useCallback((key: keyof FilterState) => {
    setFiltersState(prev => ({
      ...prev,
      [key]: DEFAULT_FILTER_STATE[key]
    }));
  }, []);

  // Apply filters to products array
  const applyFilters = useCallback((products: DummyProduct[]): DummyProduct[] => {
    if (!products || products.length === 0) return [];

    let filtered = [...products];

    // Apply category filter
    if (filters.category) {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === filters.category?.toLowerCase()
      );
    }

    // Apply price range filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      filtered = filtered.filter(product => {
        const price = product.price * (1 - product.discountPercentage / 100);
        return price >= min && price <= max;
      });
    }

    // Apply rating filter
    if (filters.rating) {
      filtered = filtered.filter(product => 
        product.rating >= filters.rating!
      );
    }

    // Apply brand filter
    if (filters.brand) {
      filtered = filtered.filter(product => 
        product.brand.toLowerCase() === filters.brand?.toLowerCase()
      );
    }

    // Apply sorting
    if (filters.sortBy) {
      filtered.sort((a, b) => {
        let aValue: any, bValue: any;
        
        switch (filters.sortBy) {
          case 'price':
            aValue = a.price * (1 - a.discountPercentage / 100);
            bValue = b.price * (1 - b.discountPercentage / 100);
            break;
          case 'rating':
            aValue = a.rating;
            bValue = b.rating;
            break;
          case 'title':
            aValue = a.title.toLowerCase();
            bValue = b.title.toLowerCase();
            break;
          default:
            return 0;
        }

        if (filters.order === 'desc') {
          return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
        } else {
          return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
        }
      });
    }

    return filtered;
  }, [filters]);

  // Get filtered count without actually filtering
  const getFilteredCount = useCallback((products: DummyProduct[]): number => {
    return applyFilters(products).length;
  }, [applyFilters]);

  // Calculate active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    
    if (filters.category) count++;
    if (filters.priceRange) count++;
    if (filters.rating) count++;
    if (filters.brand) count++;
    if (filters.sortBy !== DEFAULT_FILTER_STATE.sortBy) count++;
    if (filters.order !== DEFAULT_FILTER_STATE.order) count++;
    
    return count;
  }, [filters]);

  // Check if any filters are active
  const hasActiveFilters = useMemo(() => {
    return activeFiltersCount > 0;
  }, [activeFiltersCount]);

  // Memoized state
  const state = useMemo((): FiltersState => ({
    filters,
    activeFiltersCount,
    hasActiveFilters
  }), [filters, activeFiltersCount, hasActiveFilters]);

  // Memoized actions
  const actions = useMemo((): FiltersActions => ({
    setFilters,
    updateFilter,
    resetFilters,
    clearFilter,
    applyFilters,
    getFilteredCount
  }), [
    setFilters,
    updateFilter,
    resetFilters,
    clearFilter,
    applyFilters,
    getFilteredCount
  ]);

  return [state, actions];
};

// Hook for extracting filter options from products
export const useFilterOptions = (products: DummyProduct[]) => {
  return useMemo(() => {
    if (!products || products.length === 0) {
      return {
        categories: [],
        brands: [],
        priceRange: [0, 1000] as [number, number],
        maxRating: 5
      };
    }

    // Extract unique categories
    const categories = [...new Set(products.map(p => p.category))].sort();

    // Extract unique brands
    const brands = [...new Set(products.map(p => p.brand))].filter(Boolean).sort();

    // Calculate price range (considering discounts)
    const prices = products.map(p => p.price * (1 - p.discountPercentage / 100));
    const priceRange: [number, number] = [
      Math.floor(Math.min(...prices)),
      Math.ceil(Math.max(...prices))
    ];

    // Find max rating
    const maxRating = Math.max(...products.map(p => p.rating));

    return {
      categories,
      brands,
      priceRange,
      maxRating
    };
  }, [products]);
};

export default useFilters;