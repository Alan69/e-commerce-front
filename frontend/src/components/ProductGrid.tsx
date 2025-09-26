import React from 'react';
import { Grid, Pagination, Center, Skeleton, Text, Container } from '@mantine/core';
import ProductCard from './ProductCard';
import { DummyProduct } from '../types';

interface ProductGridProps {
  products: DummyProduct[];
  isLoading?: boolean;
  error?: string;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onProductClick?: (productId: number) => void;
  itemsPerPage?: number;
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

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  isLoading = false,
  error,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  onProductClick,
  itemsPerPage = 12
}) => {
  // Show loading skeletons
  if (isLoading) {
    return (
      <Container size="xl" className="py-8">
        <Grid gutter="lg">
          {Array.from({ length: itemsPerPage }).map((_, index) => (
            <Grid.Col key={index} xs={12} sm={6} md={4} lg={3}>
              <ProductCardSkeleton />
            </Grid.Col>
          ))}
        </Grid>
      </Container>
    );
  }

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
  if (!products || products.length === 0) {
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

  return (
    <Container size="xl" className="py-8">
      {/* Products Grid */}
      <Grid gutter="lg" className="mb-8">
        {products.map((product) => (
          <Grid.Col key={product.id} xs={12} sm={6} md={4} lg={3}>
            <ProductCard 
              product={product} 
              onProductClick={onProductClick}
            />
          </Grid.Col>
        ))}
      </Grid>

      {/* Pagination */}
      {totalPages > 1 && onPageChange && (
        <Center>
          <Pagination
            value={currentPage}
            onChange={onPageChange}
            total={totalPages}
            size="md"
            radius="md"
            withEdges
            className="mt-8"
          />
        </Center>
      )}
    </Container>
  );
};

export default ProductGrid;