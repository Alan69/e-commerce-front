import React, { useMemo, useState, useEffect } from 'react';
import { Container, Center, Text, Skeleton, Grid, Loader } from '@mantine/core';
import ProductCard from './ProductCard';
import VirtualizedGrid from './common/VirtualizedGrid';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { DummyProduct } from '../types';

interface VirtualizedProductGridProps {
  products: DummyProduct[];
  isLoading?: boolean;
  error?: string;
  onProductClick?: (productId: number) => void;
  hasMore?: boolean;
  onLoadMore?: () => void;
  virtualized?: boolean;
  containerHeight?: number;
  itemHeight?: number;
  itemsPerRow?: number;
}

const ProductCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-lg shadow-sm p-4">
    <Skeleton height={200} radius="md" className="mb-4" />
    <Skeleton height={12} radius="xl" className="mb-2" />
    <Skeleton height={16} radius="xl" className="mb-2" width="70%" />
    <div className="flex items-center gap-2 mb-2">
      <Skeleton height={16} width={80} radius="xl" />
      <Skeleton height={12} width={30} radius="xl" />
    </div>
    <div className="flex items-center gap-2 mb-3">
      <Skeleton height={20} width={60} radius="xl" />
      <Skeleton height={16} width={50} radius="xl" />
    </div>
    <Skeleton height={12} radius="xl" className="mb-3" width="60%" />
    <Skeleton height={36} radius="md" />
  </div>
);

const VirtualizedProductGrid: React.FC<VirtualizedProductGridProps> = ({
  products,
  isLoading = false,
  error,
  onProductClick,
  hasMore = false,
  onLoadMore,
  virtualized = false,
  containerHeight = 600,
  itemHeight = 400,
  itemsPerRow = 4,
}) => {
  const [loadingMore, setLoadingMore] = useState(false);

  // Infinite scroll setup
  const { lastElementRef } = useInfiniteScroll(
    async () => {
      if (onLoadMore && hasMore && !loadingMore) {
        setLoadingMore(true);
        await onLoadMore();
        setLoadingMore(false);
      }
    },
    hasMore,
    { enabled: !!onLoadMore }
  );

  // Render product card
  const renderProductCard = (product: DummyProduct, index: number) => (
    <ProductCard
      key={product.id}
      product={product}
      onProductClick={onProductClick}
    />
  );

  // Show error state
  if (error) {
    return (
      <Container size="xl" className="py-8">
        <Center>
          <div className="text-center">
            <Text size="lg" color="red" className="mb-2">
              Error loading products
            </Text>
            <Text size="sm" color="dimmed">
              {error}
            </Text>
          </div>
        </Center>
      </Container>
    );
  }

  // Show empty state
  if (!isLoading && (!products || products.length === 0)) {
    return (
      <Container size="xl" className="py-8">
        <Center>
          <div className="text-center">
            <Text size="lg" className="mb-2">
              No products found
            </Text>
            <Text size="sm" color="dimmed">
              Try adjusting your search or filters
            </Text>
          </div>
        </Center>
      </Container>
    );
  }

  // Show initial loading state
  if (isLoading && products.length === 0) {
    return (
      <Container size="xl" className="py-8">
        <Grid gutter="lg">
          {Array.from({ length: 12 }).map((_, index) => (
            <Grid.Col key={index} xs={12} sm={6} md={4} lg={3}>
              <ProductCardSkeleton />
            </Grid.Col>
          ))}
        </Grid>
      </Container>
    );
  }

  return (
    <Container size="xl" className="py-8">
      {virtualized && products.length > 20 ? (
        // Use virtualized grid for large datasets
        <VirtualizedGrid
          items={products}
          renderItem={renderProductCard}
          itemHeight={itemHeight}
          containerHeight={containerHeight}
          itemsPerRow={itemsPerRow}
          gap={16}
          overscan={5}
          className="rounded-lg"
        />
      ) : (
        // Use regular grid for smaller datasets
        <Grid gutter="lg">
          {products.map((product, index) => {
            const isLast = index === products.length - 1;
            return (
              <Grid.Col
                key={product.id}
                xs={12}
                sm={6}
                md={4}
                lg={3}
                ref={isLast && hasMore ? lastElementRef : undefined}
              >
                <ProductCard
                  product={product}
                  onProductClick={onProductClick}
                />
              </Grid.Col>
            );
          })}
        </Grid>
      )}

      {/* Loading more indicator */}
      {(loadingMore || isLoading) && products.length > 0 && (
        <Center className="mt-8">
          <div className="flex items-center gap-3">
            <Loader size="sm" />
            <Text size="sm" color="dimmed">
              Loading more products...
            </Text>
          </div>
        </Center>
      )}

      {/* No more items indicator */}
      {!hasMore && products.length > 0 && !isLoading && (
        <Center className="mt-8">
          <Text size="sm" color="dimmed">
            You've reached the end of the products
          </Text>
        </Center>
      )}
    </Container>
  );
};

export default VirtualizedProductGrid;