import React, { useState } from 'react';
import { Button, Rating, Text, Badge, Notification, Card, Stack, Group, ActionIcon } from '@mantine/core';
import { IconShoppingCart, IconHeart, IconEye } from '@tabler/icons-react';
import ProductCarousel from './ProductCarousel/ProductCarousel';
import WishlistButton from './WishlistButton';
import ResponsiveImage from './common/ResponsiveImage';
import { DummyProduct } from '../types';
import { useAddToCartMutation } from '../store/cart/cart.api';
import { prefetchProduct, prefetchRelatedProducts } from '../utils/prefetch';

interface ProductCardProps {
  product: DummyProduct;
  onProductClick?: (productId: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick }) => {
  const [addToCart] = useAddToCartMutation();
  const [showNotification, setShowNotification] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      await addToCart({ product, quantity: 1 }).unwrap();
      setShowNotification('Added to cart');
      setTimeout(() => setShowNotification(null), 2000);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  const handleProductClick = () => {
    if (onProductClick) {
      onProductClick(product.id);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    // Prefetch product details on hover
    prefetchProduct(product.id);
    
    // Prefetch related products
    if (product.category) {
      prefetchRelatedProducts(product.category, product.id);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const hasDiscount = product.discountPercentage > 0;
  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  return (
    <Card
      shadow="sm"
      padding={0}
      radius="lg"
      withBorder={false}
      style={{
        cursor: 'pointer',
        transition: 'all 0.4s ease',
        height: '100%',
        overflow: 'hidden',
        background: 'white',
        border: '1px solid #f0f0f0',
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: isHovered 
          ? '0 20px 40px rgba(0,0,0,0.12)' 
          : '0 5px 15px rgba(0,0,0,0.08)'
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {showNotification && (
        <div style={{ position: 'absolute', top: '15px', left: '15px', zIndex: 20 }}>
          <Notification
            color="green"
            onClose={() => setShowNotification(null)}
            withCloseButton={false}
            style={{
              background: '#28a745',
              color: 'white',
              borderRadius: '25px',
              fontSize: '12px',
              padding: '8px 16px'
            }}
          >
            {showNotification}
          </Notification>
        </div>
      )}
      
      <div onClick={handleProductClick}>
        {/* Product Image */}
        <Card.Section style={{ position: 'relative', overflow: 'hidden' }}>
          {product.images && product.images.length > 1 ? (
            <ProductCarousel images={product.images} />
          ) : (
            <div style={{ 
              height: '320px', 
              overflow: 'hidden', 
              background: '#f8f9fa',
              position: 'relative'
            }}>
              <div style={{
                transition: 'transform 0.4s ease',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                width: '100%',
                height: '100%'
              }}>
                <ResponsiveImage
                  src={product.thumbnail || product.images?.[0] || ''}
                  alt={product.title}
                  aspectRatio="square"
                  sizes={{
                    mobile: { width: 300 },
                    tablet: { width: 400 },
                    desktop: { width: 500 },
                  }}
                  lazy={true}
                  quality={85}
                />
              </div>
              
              {/* Overlay on hover */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(26, 26, 26, 0.3)',
                opacity: isHovered ? 1 : 0,
                transition: 'opacity 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Group gap="md">
                  <ActionIcon
                    size="lg"
                    style={{
                      background: 'white',
                      color: '#1a1a1a',
                      borderRadius: '50%',
                      boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleProductClick();
                    }}
                  >
                    <IconEye size={20} />
                  </ActionIcon>
                  <ActionIcon
                    size="lg"
                    style={{
                      background: '#ffd700',
                      color: '#1a1a1a',
                      borderRadius: '50%',
                      boxShadow: '0 4px 15px rgba(255, 215, 0, 0.3)'
                    }}
                    onClick={handleAddToCart}
                  >
                    <IconShoppingCart size={20} />
                  </ActionIcon>
                </Group>
              </div>
            </div>
          )}
          
          {/* Discount Badge */}
          {hasDiscount && (
            <Badge
              style={{ 
                position: 'absolute', 
                top: '15px', 
                left: '15px', 
                zIndex: 10,
                background: '#ff4757',
                color: 'white',
                fontSize: '12px',
                fontWeight: 700,
                borderRadius: '20px',
                padding: '6px 12px',
                border: 'none'
              }}
            >
              -{Math.round(product.discountPercentage)}%
            </Badge>
          )}
          
          {/* Wishlist Button */}
          <div style={{ 
            position: 'absolute', 
            top: '15px', 
            right: '15px',
            zIndex: 10,
            opacity: isHovered ? 1 : 0.7,
            transition: 'opacity 0.3s ease'
          }}>
            <ActionIcon
              size="lg"
              style={{
                background: 'white',
                color: '#ff4757',
                borderRadius: '50%',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}
            >
              <IconHeart size={18} />
            </ActionIcon>
          </div>

          {/* Stock Badge */}
          {product.stock <= 5 && product.stock > 0 && (
            <Badge
              style={{ 
                position: 'absolute', 
                bottom: '15px', 
                right: '15px', 
                zIndex: 10,
                background: '#ffa726',
                color: 'white',
                fontSize: '11px',
                fontWeight: 600,
                borderRadius: '15px',
                padding: '4px 10px'
              }}
            >
              Only {product.stock} left
            </Badge>
          )}
        </Card.Section>

        {/* Product Info */}
        <Stack gap="sm" p="xl">
          {/* Brand */}
          {product.brand && (
            <Text 
              style={{ 
                color: '#999',
                textTransform: 'uppercase',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '1px'
              }}
            >
              {product.brand}
            </Text>
          )}
          
          {/* Title */}
          <Text
            style={{
              fontWeight: 600,
              fontSize: '16px',
              lineHeight: 1.4,
              color: '#1a1a1a',
              height: '44px',
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              marginBottom: '8px'
            }}
          >
            {product.title}
          </Text>

          {/* Rating */}
          <Group justify="space-between" align="center" style={{ marginBottom: '8px' }}>
            <Group gap="xs" align="center">
              <Rating 
                value={product.rating} 
                fractions={2} 
                readOnly 
                size="sm"
                style={{
                  '& .mantine-Rating-symbolFilled': {
                    color: '#ffd700'
                  }
                }}
              />
              <Text size="sm" style={{ color: '#666', fontSize: '13px' }}>
                ({product.rating})
              </Text>
            </Group>
          </Group>

          {/* Price */}
          <Group justify="space-between" align="center" style={{ marginBottom: '15px' }}>
            <div>
              {hasDiscount ? (
                <Group gap="xs" align="center">
                  <Text
                    style={{
                      fontSize: '20px',
                      fontWeight: 700,
                      color: '#ff4757'
                    }}
                  >
                    ${discountedPrice.toFixed(2)}
                  </Text>
                  <Text
                    style={{
                      fontSize: '14px',
                      textDecoration: 'line-through',
                      color: '#999'
                    }}
                  >
                    ${product.price.toFixed(2)}
                  </Text>
                </Group>
              ) : (
                <Text
                  style={{
                    fontSize: '20px',
                    fontWeight: 700,
                    color: '#1a1a1a'
                  }}
                >
                  ${product.price.toFixed(2)}
                </Text>
              )}
            </div>
          </Group>
        </Stack>
      </div>

      {/* Add to Cart Button */}
      <Card.Section p="xl" pt={0}>
        <Button
          fullWidth
          style={{
            background: product.stock === 0 
              ? '#ccc' 
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            fontWeight: 700,
            borderRadius: '25px',
            padding: '15px',
            fontSize: '14px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            boxShadow: product.stock === 0 
              ? 'none' 
              : '0 4px 15px rgba(102, 126, 234, 0.3)',
            transition: 'all 0.3s ease'
          }}
          leftSection={<IconShoppingCart size={18} />}
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={product.stock === 0 ? '' : 'hover:scale-105'}
        >
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </Card.Section>
    </Card>
  );
};

export default ProductCard;