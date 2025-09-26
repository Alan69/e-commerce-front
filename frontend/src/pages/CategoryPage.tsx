import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
  Breadcrumbs,
  Anchor,
  Button,
  ActionIcon,
  Drawer,
  Badge,
  Switch,
  Paper,
  Divider
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconFilter, IconGridDots, IconList, IconHome, IconInfinity, IconAdjustments } from '@tabler/icons-react';
import ProductCard from '../components/ProductCard';
import ProductFilters from '../components/ProductFilters';
import VirtualizedProductGrid from '../components/VirtualizedProductGrid';
import { useGetProductsByCategoryQuery, useGetProductsQuery } from '../store/products/products.api';
import { useFilters, useFilterOptions } from '../hooks/useFilters';
import { useVirtualizedProducts } from '../hooks/useVirtualizedProducts';
import { SORT_OPTIONS } from '../types';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [useInfiniteScroll, setUseInfiniteScroll] = useState(false);
  const [filtersOpened, { open: openFilters, close: closeFilters }] = useDisclosure(false);
  
  const itemsPerPage = 20;
  const skip = (page - 1) * itemsPerPage;

  // Initialize filters with category from URL
  const [filtersState, filtersActions] = useFilters({
    syncWithUrl: true,
    defaultFilters: { category: categoryName }
  });

  // Use virtualized products hook for infinite scroll mode
  const virtualizedProducts = useVirtualizedProducts({
    initialLimit: itemsPerPage,
    filters: filtersState,
    enabled: useInfiniteScroll
  });

  // Regular pagination query
  const { data: productsData, isLoading, error } = useGetProductsByCategoryQuery(
    {
      category: categoryName || '',
      limit: itemsPerPage,
      skip,
      ...filtersState
    },
    { 
      skip: useInfiniteScroll || !categoryName,
      refetchOnMountOrArgChange: true 
    }
  );

  // Get filter options for the current category
  const filterOptions = useFilterOptions(categoryName);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [filtersState]);

  // Update URL when category changes
  useEffect(() => {
    if (categoryName && categoryName !== filtersState.category) {
      filtersActions.setCategory(categoryName);
    }
  }, [categoryName, filtersState.category, filtersActions]);

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeProducts = useInfiniteScroll ? virtualizedProducts.products : productsData?.products || [];
  const totalCount = useInfiniteScroll ? virtualizedProducts.total : productsData?.total || 0;
  const isProductsLoading = useInfiniteScroll ? virtualizedProducts.isLoading : isLoading;

  const breadcrumbItems = [
    { title: 'Home', href: '/' },
    { title: 'Categories', href: '/categories' },
    { title: categoryName?.replace('-', ' ')?.toUpperCase() || 'Category', href: '#' }
  ];

  if (error) {
    return (
      <Container size="xl" py={60}>
        <Paper p="xl" radius="lg" style={{ textAlign: 'center', border: '1px solid #ff4757' }}>
          <Text size="lg" c="red" fw={600}>
            Category not found or error loading products
          </Text>
          <Button
            mt="md"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none'
            }}
            onClick={() => navigate('/')}
          >
            Return Home
          </Button>
        </Paper>
      </Container>
    );
  }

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
                    fontSize: '14px',
                    textTransform: 'capitalize'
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
                  marginBottom: '20px',
                  textTransform: 'capitalize'
                }}
              >
                {categoryName?.replace('-', ' ')} Collection
              </Title>
              <Text
                size="lg"
                style={{
                  color: '#ccc',
                  fontSize: '18px',
                  maxWidth: '600px'
                }}
              >
                Discover premium {categoryName?.replace('-', ' ')} products carefully curated for style and quality
              </Text>
            </div>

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
                {totalCount} Products Found
              </Badge>
              {totalCount > 50 && (
                <Badge
                  size="lg"
                  style={{
                    background: '#ff4757',
                    color: 'white',
                    fontSize: '14px',
                    padding: '10px 20px'
                  }}
                >
                  Free Shipping Available
                </Badge>
              )}
            </Group>
          </Stack>
        </Container>
      </section>

      <Container size="xl" py="xl">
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
                  Filters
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
                isLoading={isProductsLoading}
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

                  {/* Infinite Scroll Toggle */}
                  <Group gap="xs">
                    <IconInfinity size={18} color="#666" />
                    <Switch
                      checked={useInfiniteScroll}
                      onChange={(event) => setUseInfiniteScroll(event.currentTarget.checked)}
                      color="blue"
                      label="Infinite Scroll"
                    />
                  </Group>
                </Group>
              </Group>
            </Paper>

            {/* Active Filters */}
            {Object.keys(filtersState).some(key => 
              filtersState[key as keyof typeof filtersState] && 
              key !== 'category' && 
              key !== 'limit' && 
              key !== 'skip'
            ) && (
              <Paper p="md" radius="lg" mb="xl" style={{ background: '#f8f9fa', border: '1px solid #e9ecef' }}>
                <Group gap="md">
                  <Text size="sm" fw={600} style={{ color: '#666' }}>
                    Active Filters:
                  </Text>
                  {Object.entries(filtersState).map(([key, value]) => {
                    if (!value || key === 'category' || key === 'limit' || key === 'skip') return null;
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

            {/* Products Grid */}
            {isProductsLoading ? (
              <Grid gutter="xl">
                {Array.from({ length: itemsPerPage }).map((_, index) => (
                  <Grid.Col key={index} span={{ base: 12, sm: 6, md: 4, lg: 3 }}>
                    <Skeleton height={400} radius="lg" />
                  </Grid.Col>
                ))}
              </Grid>
            ) : activeProducts.length === 0 ? (
              <Paper
                p="xl"
                radius="lg"
                style={{
                  textAlign: 'center',
                  background: 'white',
                  border: '1px solid #e9ecef'
                }}
              >
                <Text size="lg" fw={600} mb="md" style={{ color: '#1a1a1a' }}>
                  No products found
                </Text>
                <Text mb="lg" style={{ color: '#666' }}>
                  Try adjusting your filters or browse other categories
                </Text>
                <Button
                  onClick={filtersActions.clearAll}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none'
                  }}
                >
                  Clear Filters
                </Button>
              </Paper>
            ) : useInfiniteScroll ? (
              <VirtualizedProductGrid
                products={activeProducts}
                onProductClick={handleProductClick}
                isLoading={virtualizedProducts.isLoading}
                hasNextPage={virtualizedProducts.hasNextPage}
                onLoadMore={virtualizedProducts.loadMore}
              />
            ) : (
              <>
                <Grid gutter="xl">
                  {activeProducts.map((product) => (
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
      </Container>

      {/* Mobile Filters Drawer */}
      <Drawer
        opened={filtersOpened}
        onClose={closeFilters}
        title="Filter Products"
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
          isLoading={isProductsLoading}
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

export default CategoryPage;