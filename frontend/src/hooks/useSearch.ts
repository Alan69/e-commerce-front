import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDebouncedValue } from '@mantine/hooks';
import { useSearchProductsQuery } from '../store/products/products.api';
import { DummyProduct, STORAGE_KEYS } from '../types';

interface UseSearchOptions {
  debounceMs?: number;
  minQueryLength?: number;
  limit?: number;
  autoSearch?: boolean;
  persistHistory?: boolean;
}

interface SearchState {
  query: string;
  debouncedQuery: string;
  results: DummyProduct[];
  total: number;
  isLoading: boolean;
  error: string | null;
  hasSearched: boolean;
  history: string[];
}

interface SearchActions {
  setQuery: (query: string) => void;
  search: (query?: string) => void;
  clearSearch: () => void;
  clearHistory: () => void;
  navigateToResults: (query?: string) => void;
}

export const useSearch = (options: UseSearchOptions = {}): [SearchState, SearchActions] => {
  const {
    debounceMs = 300,
    minQueryLength = 2,
    limit = 20,
    autoSearch = true,
    persistHistory = true
  } = options;

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Local state
  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [hasSearched, setHasSearched] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [debouncedQuery] = useDebouncedValue(query, debounceMs);

  // API call
  const {
    data: searchResults,
    isLoading,
    error: apiError,
    refetch
  } = useSearchProductsQuery(
    { q: debouncedQuery, limit },
    { 
      skip: !autoSearch || debouncedQuery.length < minQueryLength || !hasSearched,
      refetchOnMountOrArgChange: true 
    }
  );

  // Load search history from localStorage
  useEffect(() => {
    if (!persistHistory) return;

    const savedHistory = localStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY);
    if (savedHistory) {
      try {
        const history = JSON.parse(savedHistory);
        setSearchHistory(Array.isArray(history) ? history.slice(0, 10) : []);
      } catch (error) {
        console.error('Failed to parse search history:', error);
        setSearchHistory([]);
      }
    }
  }, [persistHistory]);

  // Save search to history
  const saveToHistory = useCallback((searchQuery: string) => {
    if (!persistHistory || !searchQuery.trim()) return;

    const updatedHistory = [
      searchQuery.trim(),
      ...searchHistory.filter(item => item !== searchQuery.trim())
    ].slice(0, 10);

    setSearchHistory(updatedHistory);
    localStorage.setItem(STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(updatedHistory));
  }, [searchHistory, persistHistory]);

  // Search function
  const search = useCallback((searchQuery?: string) => {
    const queryToSearch = searchQuery || query;
    if (!queryToSearch.trim()) return;

    setHasSearched(true);
    saveToHistory(queryToSearch);
    
    if (!autoSearch) {
      refetch();
    }
  }, [query, saveToHistory, autoSearch, refetch]);

  // Clear search
  const clearSearch = useCallback(() => {
    setQuery('');
    setHasSearched(false);
  }, []);

  // Clear search history
  const clearHistory = useCallback(() => {
    setSearchHistory([]);
    if (persistHistory) {
      localStorage.removeItem(STORAGE_KEYS.SEARCH_HISTORY);
    }
  }, [persistHistory]);

  // Navigate to search results page
  const navigateToResults = useCallback((searchQuery?: string) => {
    const queryToSearch = searchQuery || query;
    if (!queryToSearch.trim()) return;

    saveToHistory(queryToSearch);
    navigate(`/search?q=${encodeURIComponent(queryToSearch.trim())}`);
  }, [query, navigate, saveToHistory]);

  // Auto-search when debounced query changes
  useEffect(() => {
    if (autoSearch && debouncedQuery.length >= minQueryLength && !hasSearched) {
      setHasSearched(true);
    }
  }, [debouncedQuery, minQueryLength, autoSearch, hasSearched]);

  // Memoized state
  const state = useMemo((): SearchState => ({
    query,
    debouncedQuery,
    results: searchResults?.products || [],
    total: searchResults?.total || 0,
    isLoading,
    error: apiError ? 'Failed to search products' : null,
    hasSearched,
    history: searchHistory
  }), [
    query,
    debouncedQuery,
    searchResults,
    isLoading,
    apiError,
    hasSearched,
    searchHistory
  ]);

  // Memoized actions
  const actions = useMemo((): SearchActions => ({
    setQuery,
    search,
    clearSearch,
    clearHistory,
    navigateToResults
  }), [search, clearSearch, clearHistory, navigateToResults]);

  return [state, actions];
};

// Hook for search suggestions
export const useSearchSuggestions = (query: string, options: { limit?: number } = {}) => {
  const { limit = 5 } = options;
  
  const [debouncedQuery] = useDebouncedValue(query, 200);
  
  const {
    data: searchResults,
    isLoading,
    error
  } = useSearchProductsQuery(
    { q: debouncedQuery, limit },
    { 
      skip: debouncedQuery.length < 2,
      refetchOnMountOrArgChange: true 
    }
  );

  return {
    suggestions: searchResults?.products?.map(product => ({
      id: product.id,
      title: product.title,
      category: product.category,
      brand: product.brand,
      thumbnail: product.thumbnail
    })) || [],
    isLoading,
    error: error ? 'Failed to load suggestions' : null
  };
};

export default useSearch;