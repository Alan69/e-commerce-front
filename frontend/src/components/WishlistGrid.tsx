import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Grid, 
  Card, 
  Image, 
  Text, 
  Button, 
  Group, 
  Badge, 
  Rating, 
  ActionIcon,
  Checkbox,
  Stack,
  Alert,
  Divider,
  Paper,
  SimpleGrid
} from '@mantine/core';
import { IconShoppingCart, IconTrash, IconHeart, IconEye, IconCheck } from '@tabler/icons-react';
import { DummyProduct } from '../types';
import { useRemoveFromWishlistMutation } from '../store/wishlist/wishlist.api';
import { useAddToCartMutation } from '../store/cart/cart.api';
import WishlistButton from './WishlistButton';

interface WishlistItem {
  product: DummyProduct;
}

interface WishlistGridProps {
  items: WishlistItem[];
  showBulkActions?: boolean;
  onProductClick?: (productId: number) => void;
  isLoading?: boolean;
}

export const WishlistGrid: React.FC<WishlistGridProps> = ({
  items,
  showBulkActions = true,
  onProductClick,
  isLoading = false
}) => {
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [removeFromWishlist] = useRemoveFromWishlistMutation();
  const [addToCart] = useAddToCartMutation();

  const handleSelectItem = (productId: number) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(productId)) {
      newSelected.delete(productId);
    } else {
      newSelected.add(productId);
    }
    setSelectedItems(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedItems.size === items.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(items.map(item => item.product.id)));
    }
  };

  const handleRemoveSelected = async () => {
    try {
      await Promise.all(
        Array.from(selectedItems).map(id => removeFromWishlist(id).unwrap())
      );
      setSelectedItems(new Set());
    } catch (error) {
      console.error('Failed to remove items:', error);
    }
  };

  const handleAddAllToCart = async () => {
    try {
      await Promise.all(
        Array.from(selectedItems).map(id => {
          const item = items.find(item => item.product.id === id);
          if (item) {
            return addToCart({ product: item.product, quantity: 1 }).unwrap();
          }
          return Promise.resolve();
        })
      );
      setSelectedItems(new Set());
    } catch (error) {
      console.error('Failed to add items to cart:', error);
    }
  };

  const handleProductClick = (productId: number) => {
    if (onProductClick) {
      onProductClick(productId);
    }
  };

  const handleAddToCart = async (product: DummyProduct, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      await addToCart({ product, quantity: 1 }).unwrap();
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  if (items.length === 0) {
    return (
      <Paper p="xl" radius="lg" style={{ textAlign: 'center', border: '1px solid #e9ecef' }}>
        <IconHeart size={64} style={{ color: '#ccc', marginBottom: '20px' }} />
        <Text size="lg" fw={600} mb="md" style={{ color: '#1a1a1a' }}>
          Your wishlist is empty
        </Text>
        <Text style={{ color: '#666' }}>
          Start adding products to your wishlist to see them here
        </Text>
      </Paper>
    );
  }

  return (
    <Stack gap="lg">
      {/* Bulk Actions */}
      {showBulkActions && (
        <Paper p="md" radius="lg" style={{ background: '#f8f9fa', border: '1px solid #e9ecef' }}>
          <Group justify="space-between">
            <Group gap="md">
              <Checkbox
                checked={selectedItems.size === items.length && items.length > 0}
                indeterminate={selectedItems.size > 0 && selectedItems.size < items.length}
                onChange={handleSelectAll}
                label={
                  <Text fw={600}>
                    {selectedItems.size === 0 
                      ? 'Select All' 
                      : `${selectedItems.size} selected`
                    }
                  </Text>
                }
                styles={{
                  input: {
                    '&:checked': {
                      backgroundColor: '#667eea',
                      borderColor: '#667eea'
                    }
                  }
                }}
              />
            </Group>
            
            {selectedItems.size > 0 && (
              <Group gap="xs">
                <Button
                  variant="outline"
                  size="sm"
                  leftSection={<IconShoppingCart size={16} />}
                  onClick={handleAddAllToCart}
                  style={{
                    borderColor: '#28a745',
                    color: '#28a745'
                  }}
                >
                  Add to Cart ({selectedItems.size})
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  leftSection={<IconTrash size={16} />}
                  onClick={handleRemoveSelected}
                  style={{
                    borderColor: '#ff4757',
                    color: '#ff4757'
                  }}
                >
                  Remove ({selectedItems.size})
                </Button>
              </Group>
            )}
          </Group>
        </Paper>
      )}

      {/* Products Grid */}
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg">
        {items.map((item) => {
          const { product } = item;
          const hasDiscount = product.discountPercentage > 0;
          const discountedPrice = hasDiscount
            ? product.price * (1 - product.discountPercentage / 100)
            : product.price;

          return (
            <Card
              key={product.id}
              shadow="sm"
              padding="0"
              radius="lg"
              withBorder
              style={{
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                height: '100%',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                borderColor: selectedItems.has(product.id) ? '#667eea' : '#e9ecef',
                backgroundColor: selectedItems.has(product.id) ? '#f0f4ff' : 'white'
              }}
              className="hover:shadow-lg hover:scale-[1.02]"
              onClick={() => handleProductClick(product.id)}
            >
              {/* Image Section */}
              <Card.Section 
                style={{ 
                  position: 'relative', 
                  height: '250px', 
                  overflow: 'hidden',
                  background: '#f8f9fa',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {showBulkActions && (
                  <Checkbox
                    checked={selectedItems.has(product.id)}
                    onChange={() => handleSelectItem(product.id)}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      zIndex: 10
                    }}
                    styles={{
                      input: {
                        backgroundColor: 'white',
                        '&:checked': {
                          backgroundColor: '#667eea',
                          borderColor: '#667eea'
                        }
                      }
                    }}
                  />
                )}

                {hasDiscount && (
                  <Badge
                    color="red"
                    variant="filled"
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      zIndex: 10,
                      background: '#ff4757'
                    }}
                    size="sm"
                    radius="md"
                  >
                    -{Math.round(product.discountPercentage)}%
                  </Badge>
                )}

                <Image
                  src={product.thumbnail || product.images?.[0]}
                  alt={product.title}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'cover'
                  }}
                />

                {/* Hover Actions */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'rgba(0,0,0,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  zIndex: 5
                }}
                className="hover:opacity-100"
                >
                  <Group gap="md">
                    <ActionIcon
                      variant="filled"
                      color="white"
                      size="lg"
                      radius="xl"
                      onClick={(e) => { e.stopPropagation(); handleProductClick(product.id); }}
                      aria-label="View product"
                    >
                      <IconEye size={20} style={{ color: '#007bff' }} />
                    </ActionIcon>
                    <ActionIcon
                      variant="filled"
                      color="white"
                      size="lg"
                      radius="xl"
                      onClick={(e) => handleAddToCart(product, e)}
                      disabled={product.stock === 0}
                      aria-label="Add to cart"
                    >
                      <IconShoppingCart size={20} style={{ color: product.stock === 0 ? '#ced4da' : '#28a745' }} />
                    </ActionIcon>
                  </Group>
                </div>
              </Card.Section>

              {/* Product Info */}
              <Stack gap="xs" p="md" style={{ flexGrow: 1, justifyContent: 'space-between' }}>
                <div>
                  {product.brand && (
                    <Text size="xs" c="dimmed" tt="uppercase" fw={500} mb={3}>
                      {product.brand}
                    </Text>
                  )}

                  <Text fw={600} size="md" lineClamp={2} style={{ color: '#212529' }}>
                    {product.title}
                  </Text>

                  <Group gap={5} mt="xs">
                    <Rating value={product.rating} fractions={2} readOnly size="sm" color="#ffd700" />
                    <Text size="xs" c="dimmed">({product.rating})</Text>
                  </Group>

                  <Group gap="xs" mt="sm">
                    {hasDiscount ? (
                      <>
                        <Text size="lg" fw={700} style={{ color: '#ff4757' }}>
                          ${discountedPrice.toFixed(2)}
                        </Text>
                        <Text size="sm" c="dimmed" style={{ textDecoration: 'line-through' }}>
                          ${product.price.toFixed(2)}
                        </Text>
                      </>
                    ) : (
                      <Text size="lg" fw={700} style={{ color: '#212529' }}>
                        ${product.price.toFixed(2)}
                      </Text>
                    )}
                  </Group>
                </div>

                <Group gap="xs" mt="md">
                  <Button
                    flex={1}
                    variant="gradient"
                    gradient={{ from: '#28a745', to: '#20c997' }}
                    size="sm"
                    leftSection={<IconShoppingCart size={16} />}
                    onClick={(e) => handleAddToCart(product, e)}
                    disabled={product.stock === 0}
                    radius="md"
                    fw={600}
                    style={{ transition: 'all 0.2s ease' }}
                    className="hover:scale-[1.02]"
                  >
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </Button>
                  
                  <WishlistButton 
                    product={product} 
                    size="sm" 
                    variant="outline"
                  />
                </Group>
              </Stack>
            </Card>
          );
        })}
      </SimpleGrid>
    </Stack>
  );
};

export default WishlistGrid;