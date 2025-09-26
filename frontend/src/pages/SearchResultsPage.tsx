import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Title,
  Text,
  Group,
  Select,
  Pagination,
  Skeleton,
  Stack,
  Button,
  ActionIcon,
  Drawer,
  Badge,
  Alert,
  Highlight,
  Paper,
  Breadcrumbs,
  Anchor,
  Divider
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconFilter, IconGridDots, IconList, IconSearch, IconAlertCircle, IconHome, IconAdjustments } from '@tabler/icons-react';
import ProductCard from '../components/ProductCard';
import ProductFilters from '../components/ProductFilters';
import SearchBar from '../components/SearchBar';
import { useSearchProductsQuery } from '../store/products/products.api';
import { useFilters, useFilterOptions } from '../hooks/useFilters';
import { SORT_OPTIONS } from '../types';

const SearchResultsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') || '';
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filtersOpened, { open: openFilters, close: closeFilters }] = useDisclosure(false);
  
  const itemsPerPage = 20;
  const skip = (page - 1) * itemsPerPage;

  // Initialize filters
  const [filtersState, filtersActions] = useFilters({
    syncWithUrl: true,
    defaultFilters: { q: query }
  });

  // Get filter options for search results
  const filterOptions = useFilterOptions();

  // Search products
  const { data: searchResults, isLoading, error } = useSearchProductsQuery(
    {
      q: query,
      limit: itemsPerPage,
      skip,
      ...filtersState
    },
    { 
      skip: !query,
      refetchOnMountOrArgChange: true 
    }
  );

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [filtersState, query]);

  // Update search params when query changes
  useEffect(() => {
    if (query !== filtersState.q) {
      filtersActions.setQuery(query);
    }
  }, [query, filtersState.q, filtersActions]);

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (newQuery: string) => {
    setSearchParams({ q: newQuery });
    setPage(1);
  };

  const handleClearSearch = () => {
    navigate('/');
  };

  const products = searchResults?.products || [];
  const totalCount = searchResults?.total || 0;

  const breadcrumbItems = [
    { title: 'Home', href: '/' },
    { title: 'Search Results', href: '#' }
  ];

  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        color: 'white',
        padding: '80px 0 60px 0'
      }}>
        <Container size="xl">
          <Stack gap="lg">
            <Breadcrumbs 
              styles={{
                root: { color: '#ccc' },
                breadcrumb: { color: '#ccc', fontSize: '14px' },
                separator: { color: '#666' }
              }}
            >
              {breadcrumbItems.map((item, index) => (
                <Anchor
                  key={index}
                  onClick={() => item.href !== '#' && navigate(item.href)}
                  style={{
                    color: index === breadcrumbItems.length - 1 ? '#ffd700' : '#ccc',
                    textDecoration: 'none',
                    fontSize: '14px'
                  }}
                >
                  {item.title}
                </Anchor>
              ))}
            </Breadcrumbs>
            
            <div>
              <Title
                order={1}
                style={{
                  fontSize: '3.5rem',
                  fontWeight: 800,
                  marginBottom: '20px'
                }}
              >
                Search Results
              </Title>
              {query && (
                <Text
                  size="lg"
                  style={{
                    color: '#ccc',
                    fontSize: '18px',
                    marginBottom: '30px'
                  }}
                >
                  Showing results for{' '}
                  <span style={{ color: '#ffd700', fontWeight: 600 }}>"{query}"</span>
                </Text>
              )}
              
              {/* Search Bar */}
              <div style={{ maxWidth: '600px' }}>
                <SearchBar
                  onSearch={handleSearch}
                  onClear={handleClearSearch}
                  placeholder="Search for products, brands, or categories..."
                  size="lg"
                  className="w-full"
                />
              </div>
            </div>

            {query && (
              <Group gap="lg">
                <Badge
                  size="lg"
                  style={{
                    background: '#ffd700',
                    color: '#1a1a1a',
                    fontSize: '14px',
                    padding: '10px 20px'
                  }}
                >
                  {totalCount} Results Found
                </Badge>
                {totalCount === 0 && (
                  <Badge
                    size="lg"
                    style={{
                      background: '#ff4757',
                      color: 'white',
                      fontSize: '14px',
                      padding: '10px 20px'
                    }}
                  >
                    No Matches
                  </Badge>
                )}
              </Group>
            )}
          </Stack>
        </Container>
      </section>

      <Container size="xl" py="xl">
        {!query ? (
          // No search query
          <Paper
            p="xl"
            radius="lg"
            style={{
              textAlign: 'center',
              background: 'white',
              border: '1px solid #e9ecef'
            }}
          >
            <IconSearch size={64} style={{ color: '#ccc', marginBottom: '20px' }} />
            <Text size="lg" fw={600} mb="md" style={{ color: '#1a1a1a' }}>
              Start Your Search
            </Text>
            <Text mb="lg" style={{ color: '#666' }}>
              Enter a search term to find products, brands, or categories
            </Text>
            <div style={{ maxWidth: '400px', margin: '0 auto' }}>
              <SearchBar
                onSearch={handleSearch}
                onClear={handleClearSearch}
                placeholder="Search for anything..."
                size="lg"
                className="w-full"
              />
            </div>
          </Paper>
        ) : error ? (
          // Error state
          <Paper p="xl" radius="lg" style={{ border: '1px solid #ff4757' }}>
            <Alert
              icon={<IconAlertCircle size={16} />}
              title="Search Error"
              color="red"
            >
              There was an error performing your search. Please try again.
            </Alert>
          </Paper>
        ) : (
          <Grid gutter="xl">
            {/* Filters Sidebar - Desktop */}
            <Grid.Col span={3} className="hidden lg:block">
              <Paper
                p="xl"
                radius="lg"
                style={{
                  background: 'white',
                  border: '1px solid #e9ecef',
                  position: 'sticky',
                  top: '120px'
                }}
              >
                <Group justify="space-between" mb="lg">
                  <Text fw={700} size="lg" style={{ color: '#1a1a1a' }}>
                    Refine Search
                  </Text>
                  <ActionIcon
                    variant="subtle"
                    color="gray"
                    onClick={filtersActions.clearAll}
                  >
                    <IconAdjustments size={18} />
                  </ActionIcon>
                </Group>
                
                <ProductFilters
                  filters={filtersState}
                  onFiltersChange={filtersActions}
                  options={filterOptions}
                  isLoading={isLoading}
                />
              </Paper>
            </Grid.Col>

            {/* Main Content */}
            <Grid.Col span={{ base: 12, lg: 9 }}>
              {/* Toolbar */}
              <Paper
                p="lg"
                radius="lg"
                mb="xl"
                style={{
                  background: 'white',
                  border: '1px solid #e9ecef'
                }}
              >
                <Group justify="space-between" align="center">
                  <Group gap="lg">
                    {/* Mobile Filter Button */}
                    <Button
                      variant="outline"
                      leftSection={<IconFilter size={18} />}
                      onClick={openFilters}
                      className="lg:hidden"
                      style={{
                        borderColor: '#667eea',
                        color: '#667eea'
                      }}
                    >
                      Filters
                    </Button>

                    {/* Sort */}
                    <Select
                      label="Sort by"
                      placeholder="Choose sorting"
                      value={filtersState.sortBy || ''}
                      onChange={(value) => filtersActions.setSortBy(value || '')}
                      data={SORT_OPTIONS}
                      style={{ minWidth: '200px' }}
                      styles={{
                        input: { borderColor: '#e9ecef' }
                      }}
                    />
                  </Group>

                  <Group gap="md">
                    {/* View Mode Toggle */}
                    <Group gap="xs">
                      <ActionIcon
                        variant={viewMode === 'grid' ? 'filled' : 'outline'}
                        color="blue"
                        onClick={() => setViewMode('grid')}
                        style={{
                          background: viewMode === 'grid' ? '#667eea' : 'transparent',
                          borderColor: '#667eea'
                        }}
                      >
                        <IconGridDots size={18} />
                      </ActionIcon>
                      <ActionIcon
                        variant={viewMode === 'list' ? 'filled' : 'outline'}
                        color="blue"
                        onClick={() => setViewMode('list')}
                        style={{
                          background: viewMode === 'list' ? '#667eea' : 'transparent',
                          borderColor: '#667eea'
                        }}
                      >
                        <IconList size={18} />
                      </ActionIcon>
                    </Group>
                  </Group>
                </Group>
              </Paper>

              {/* Active Filters */}
              {Object.keys(filtersState).some(key => 
                filtersState[key as keyof typeof filtersState] && 
                key !== 'q' && 
                key !== 'limit' && 
                key !== 'skip'
              ) && (
                <Paper p="md" radius="lg" mb="xl" style={{ background: '#f8f9fa', border: '1px solid #e9ecef' }}>
                  <Group gap="md">
                    <Text size="sm" fw={600} style={{ color: '#666' }}>
                      Active Filters:
                    </Text>
                    {Object.entries(filtersState).map(([key, value]) => {
                      if (!value || key === 'q' || key === 'limit' || key === 'skip') return null;
                      return (
                        <Badge
                          key={key}
                          variant="filled"
                          style={{
                            background: '#667eea',
                            color: 'white'
                          }}
                          rightSection={
                            <ActionIcon
                              size="xs"
                              variant="transparent"
                              onClick={() => filtersActions[`set${key.charAt(0).toUpperCase() + key.slice(1)}` as keyof typeof filtersActions]?.('')}
                            >
                              ×
                            </ActionIcon>
                          }
                        >
                          {key}: {Array.isArray(value) ? value.join(', ') : value}
                        </Badge>
                      );
                    })}
                    <Button
                      variant="subtle"
                      size="xs"
                      onClick={filtersActions.clearAll}
                      style={{ color: '#ff4757' }}
                    >
                      Clear All
                    </Button>
                  </Group>
                </Paper>
              )}

              {/* Results */}
              {isLoading ? (
                <Grid gutter="xl">
                  {Array.from({ length: itemsPerPage }).map((_, index) => (
                    <Grid.Col key={index} span={{ base: 12, sm: 6, md: 4, lg: 3 }}>
                      <Skeleton height={400} radius="lg" />
                    </Grid.Col>
                  ))}
                </Grid>
              ) : products.length === 0 ? (
                <Paper
                  p="xl"
                  radius="lg"
                  style={{
                    textAlign: 'center',
                    background: 'white',
                    border: '1px solid #e9ecef'
                  }}
                >
                  <IconSearch size={64} style={{ color: '#ccc', marginBottom: '20px' }} />
                  <Text size="lg" fw={600} mb="md" style={{ color: '#1a1a1a' }}>
                    No Results Found
                  </Text>
                  <Text mb="lg" style={{ color: '#666' }}>
                    Sorry, we couldn't find any products matching{' '}
                    <span style={{ fontWeight: 600 }}>"{query}"</span>
                  </Text>
                  <Group gap="md" justify="center">
                    <Button
                      onClick={filtersActions.clearAll}
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none'
                      }}
                    >
                      Clear Filters
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => navigate('/')}
                      style={{
                        borderColor: '#667eea',
                        color: '#667eea'
                      }}
                    >
                      Browse All Products
                    </Button>
                  </Group>
                </Paper>
              ) : (
                <>
                  <Grid gutter="xl">
                    {products.map((product) => (
                      <Grid.Col
                        key={product.id}
                        span={{
                          base: 12,
                          sm: viewMode === 'list' ? 12 : 6,
                          md: viewMode === 'list' ? 12 : 4,
                          lg: viewMode === 'list' ? 12 : 3
                        }}
                      >
                        <ProductCard
                          product={product}
                          onProductClick={handleProductClick}
                        />
                      </Grid.Col>
                    ))}
                  </Grid>

                  {/* Pagination */}
                  {totalCount > itemsPerPage && (
                    <Group justify="center" mt="xl">
                      <Pagination
                        value={page}
                        onChange={handlePageChange}
                        total={Math.ceil(totalCount / itemsPerPage)}
                        size="lg"
                        radius="md"
                        styles={{
                          control: {
                            border: '1px solid #e9ecef',
                            '&[data-active]': {
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              border: 'none'
                            }
                          }
                        }}
                      />
                    </Group>
                  )}
                </>
              )}
            </Grid.Col>
          </Grid>
        )}
      </Container>

      {/* Mobile Filters Drawer */}
      <Drawer
        opened={filtersOpened}
        onClose={closeFilters}
        title="Refine Search"
        position="left"
        size="sm"
        styles={{
          title: { fontSize: '20px', fontWeight: 700 }
        }}
      >
        <ProductFilters
          filters={filtersState}
          onFiltersChange={filtersActions}
          options={filterOptions}
          isLoading={isLoading}
        />
        
        <Divider my="lg" />
        
        <Group>
          <Button
            fullWidth
            onClick={closeFilters}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none'
            }}
          >
            Apply Filters
          </Button>
        </Group>
      </Drawer>
    </div>
  );
};

export default SearchResultsPage;