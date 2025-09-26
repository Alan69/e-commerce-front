import React, { useState, useEffect, useRef } from 'react';
import {
  TextInput,
  ActionIcon,
  Autocomplete,
  Group,
  Text,
  Paper,
  Stack,
  CloseButton,
  Loader,
  Badge,
  Divider
} from '@mantine/core';
import { IconSearch, IconX, IconClock, IconTrendingUp } from '@tabler/icons-react';
import { useDebouncedValue } from '@mantine/hooks';
import { useSearchProductsQuery } from '../store/products/products.api';
import { STORAGE_KEYS } from '../types';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  onClear?: () => void;
  placeholder?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

interface SearchSuggestion {
  value: string;
  type: 'product' | 'history' | 'trending';
  productId?: number;
  category?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  onClear,
  placeholder = 'Search for products, brands, or categories...',
  size = 'md',
  className
}) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const [debouncedQuery] = useDebouncedValue(query, 300);
  
  const { data: searchResults, isLoading } = useSearchProductsQuery(
    { q: debouncedQuery, limit: 5 },
    { skip: debouncedQuery.length < 2 }
  );

  // Load search history on mount
  useEffect(() => {
    const history = localStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY);
    if (history) {
      try {
        setSearchHistory(JSON.parse(history));
      } catch (error) {
        console.error('Failed to parse search history:', error);
      }
    }
  }, []);

  const saveSearchToHistory = (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    
    const trimmedQuery = searchQuery.trim();
    const updatedHistory = [
      trimmedQuery,
      ...searchHistory.filter(item => item !== trimmedQuery)
    ].slice(0, 10); // Keep only last 10 searches
    
    setSearchHistory(updatedHistory);
    localStorage.setItem(STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(updatedHistory));
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem(STORAGE_KEYS.SEARCH_HISTORY);
  };

  const handleSubmit = (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    
    saveSearchToHistory(searchQuery);
    onSearch?.(searchQuery);
    setFocused(false);
    inputRef.current?.blur();
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleSubmit(query);
    }
  };

  const handleClear = () => {
    setQuery('');
    onClear?.();
    inputRef.current?.focus();
  };

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.value);
    handleSubmit(suggestion.value);
  };

  const removeFromHistory = (item: string, event: React.MouseEvent) => {
    event.stopPropagation();
    const updatedHistory = searchHistory.filter(historyItem => historyItem !== item);
    setSearchHistory(updatedHistory);
    localStorage.setItem(STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(updatedHistory));
  };

  // Popular/trending searches (mock data)
  const trendingSearches = [
    'iPhone', 'Laptop', 'Headphones', 'Watch', 'Shoes'
  ];

  const getSuggestions = (): SearchSuggestion[] => {
    const suggestions: SearchSuggestion[] = [];
    
    // Add product suggestions from search results
    if (searchResults?.products && debouncedQuery.length >= 2) {
      searchResults.products.slice(0, 5).forEach(product => {
        suggestions.push({
          value: product.title,
          type: 'product',
          productId: product.id,
          category: product.category
        });
      });
    }
    
    // Add search history if no current query
    if (!debouncedQuery && searchHistory.length > 0) {
      searchHistory.slice(0, 5).forEach(item => {
        suggestions.push({
          value: item,
          type: 'history'
        });
      });
    }
    
    // Add trending searches if no suggestions yet
    if (suggestions.length === 0 && !debouncedQuery) {
      trendingSearches.forEach(item => {
        suggestions.push({
          value: item,
          type: 'trending'
        });
      });
    }
    
    return suggestions;
  };

  const suggestions = getSuggestions();
  const showDropdown = focused && (suggestions.length > 0 || isLoading);

  const inputStyles = {
    input: {
      borderColor: focused ? '#667eea' : '#e9ecef',
      fontSize: size === 'lg' ? '16px' : size === 'md' ? '14px' : '13px',
      fontWeight: 500,
      padding: size === 'lg' ? '14px 50px 14px 20px' : 
               size === 'md' ? '12px 45px 12px 16px' : '10px 40px 10px 14px',
      borderRadius: size === 'lg' ? '50px' : size === 'md' ? '25px' : '20px',
      transition: 'all 0.3s ease',
      boxShadow: focused ? '0 0 0 3px rgba(102, 126, 234, 0.1)' : 'none',
      '&:focus': {
        borderColor: '#667eea'
      },
      '&::placeholder': {
        color: '#999'
      }
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%' }} className={className}>
      <TextInput
        ref={inputRef}
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
        onKeyPress={handleKeyPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 200)}
        placeholder={placeholder}
        size={size}
        styles={inputStyles}
        rightSection={
          <Group gap="xs" pr="sm">
            {isLoading && <Loader size="sm" />}
            {query && (
              <ActionIcon
                variant="subtle"
                color="gray"
                onClick={handleClear}
                size={size === 'lg' ? 'md' : 'sm'}
              >
                <IconX size={size === 'lg' ? 18 : 16} />
              </ActionIcon>
            )}
            <ActionIcon
              variant="subtle"
              color="blue"
              onClick={() => handleSubmit(query)}
              size={size === 'lg' ? 'md' : 'sm'}
              style={{ color: '#667eea' }}
            >
              <IconSearch size={size === 'lg' ? 20 : 18} />
            </ActionIcon>
          </Group>
        }
      />

      {/* Dropdown with suggestions */}
      {showDropdown && (
        <Paper
          shadow="lg"
          radius="lg"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 1000,
            background: 'white',
            border: '1px solid #e9ecef',
            marginTop: '8px',
            maxHeight: '400px',
            overflowY: 'auto'
          }}
        >
          <Stack gap={0}>
            {/* Header */}
            <div style={{ padding: '16px 20px 12px', borderBottom: '1px solid #f0f0f0' }}>
              <Group justify="space-between">
                <Text size="sm" fw={600} style={{ color: '#1a1a1a' }}>
                  {debouncedQuery ? 'Search Results' : searchHistory.length > 0 ? 'Recent Searches' : 'Trending'}
                </Text>
                {searchHistory.length > 0 && !debouncedQuery && (
                  <ActionIcon
                    variant="subtle"
                    size="sm"
                    onClick={clearSearchHistory}
                    style={{ color: '#666' }}
                  >
                    <IconX size={14} />
                  </ActionIcon>
                )}
              </Group>
            </div>

            {/* Loading state */}
            {isLoading && (
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <Loader size="sm" />
                <Text size="sm" style={{ color: '#666', marginTop: '8px' }}>
                  Searching...
                </Text>
              </div>
            )}

            {/* Suggestions */}
            {!isLoading && suggestions.map((suggestion, index) => (
              <div
                key={`${suggestion.type}-${suggestion.value}-${index}`}
                style={{
                  padding: '12px 20px',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                  borderBottom: index < suggestions.length - 1 ? '1px solid #f8f9fa' : 'none'
                }}
                className="hover:bg-gray-50"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <Group gap="md" justify="space-between">
                  <Group gap="sm">
                    {suggestion.type === 'history' && (
                      <IconClock size={16} style={{ color: '#999' }} />
                    )}
                    {suggestion.type === 'trending' && (
                      <IconTrendingUp size={16} style={{ color: '#667eea' }} />
                    )}
                    {suggestion.type === 'product' && (
                      <IconSearch size={16} style={{ color: '#28a745' }} />
                    )}
                    
                    <div>
                      <Text size="sm" style={{ color: '#1a1a1a' }}>
                        {suggestion.value}
                      </Text>
                      {suggestion.category && (
                        <Text size="xs" style={{ color: '#666', textTransform: 'capitalize' }}>
                          in {suggestion.category}
                        </Text>
                      )}
                    </div>
                  </Group>

                  <Group gap="xs">
                    {suggestion.type === 'trending' && (
                      <Badge size="xs" style={{ background: '#667eea', color: 'white' }}>
                        Popular
                      </Badge>
                    )}
                    {suggestion.type === 'product' && (
                      <Badge size="xs" style={{ background: '#28a745', color: 'white' }}>
                        Product
                      </Badge>
                    )}
                    {suggestion.type === 'history' && (
                      <ActionIcon
                        variant="subtle"
                        size="xs"
                        onClick={(e) => removeFromHistory(suggestion.value, e)}
                        style={{ color: '#999' }}
                      >
                        <IconX size={12} />
                      </ActionIcon>
                    )}
                  </Group>
                </Group>
              </div>
            ))}

            {/* No results */}
            {!isLoading && suggestions.length === 0 && debouncedQuery && (
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <Text size="sm" style={{ color: '#666' }}>
                  No suggestions found for "{debouncedQuery}"
                </Text>
              </div>
            )}
          </Stack>
        </Paper>
      )}
    </div>
  );
};

export default SearchBar;