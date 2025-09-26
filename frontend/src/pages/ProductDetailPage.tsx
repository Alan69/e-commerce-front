import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Text,
  Button,
  Rating,
  Badge,
  Divider,
  NumberInput,
  ActionIcon,
  Breadcrumbs,
  Anchor,
  Skeleton,
  Alert,
  Tabs,
  Card,
  Group,
  Avatar,
  Paper,
  Stack,
  Title,
  SimpleGrid,
  Image
} from '@mantine/core';
import {
  IconHeart,
  IconHeartFilled,
  IconShoppingCart,
  IconTruck,
  IconShield,
  IconRefresh,
  IconChevronLeft,
  IconStar,
  IconCheck,
  IconShare,
  IconPlus,
  IconMinus
} from '@tabler/icons-react';
import { useGetProductQuery, useGetProductsByCategoryQuery } from '../store/products/products.api';
import { useToggleWishlistMutation, useIsInWishlistQuery } from '../store/wishlist/wishlist.api';
import { useAddToCartMutation } from '../store/cart/cart.api';
import ProductImageCarousel from '../components/ProductImageCarousel';
import ProductGrid from '../components/ProductGrid';

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<string | null>('description');

  const { data: product, isLoading, error } = useGetProductQuery(
    productId ? parseInt(productId) : 0,
    { skip: !productId }
  );

  const { data: relatedProducts } = useGetProductsByCategoryQuery(
    { category: product?.category || '', limit: 4 },
    { skip: !product?.category }
  );

  const { data: isInWishlist } = useIsInWishlistQuery(
    productId ? parseInt(productId) : 0,
    { skip: !productId }
  );

  const [toggleWishlist] = useToggleWishlistMutation();
  const [addToCart] = useAddToCartMutation();

  const handleWishlistToggle = async () => {
    if (product) {
      try {
        await toggleWishlist(product.id).unwrap();
      } catch (error) {
        console.error('Failed to toggle wishlist:', error);
      }
    }
  };

  const handleAddToCart = async () => {
    if (product) {
      try {
        await addToCart({ product, quantity }).unwrap();
        // Could show success notification here
      } catch (error) {
        console.error('Failed to add to cart:', error);
      }
    }
  };

  const handleBuyNow = async () => {
    await handleAddToCart();
    navigate('/cart');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (isLoading) {
    return (
      <Container size="xl" py="xl">
        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Skeleton height={500} radius="lg" />
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack gap="md">
              <Skeleton height={30} />
              <Skeleton height={60} />
              <Skeleton height={20} />
              <Skeleton height={40} />
              <Skeleton height={50} />
            </Stack>
          </Grid.Col>
        </Grid>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container size="xl" py="xl">
        <Paper p="xl" radius="lg" style={{ textAlign: 'center', border: '1px solid #ff4757' }}>
          <Text size="lg" c="red" fw={600} mb="md">
            Product not found
          </Text>
          <Button
            onClick={handleGoBack}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none'
            }}
          >
            Go Back
          </Button>
        </Paper>
      </Container>
    );
  }

  const discountedPrice = product.price * (1 - product.discountPercentage / 100);
  const hasDiscount = product.discountPercentage > 0;
  const inStock = product.stock > 0;

  const breadcrumbItems = [
    { title: 'Home', href: '/' },
    { title: 'Products', href: '/products' },
    { title: product.category, href: `/category/${product.category}` },
    { title: product.title, href: '#' }
  ];

  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh' }}>
      {/* Breadcrumbs & Back Button */}
      <Container size="xl" pt="lg">
        <Group justify="space-between" mb="lg">
          <Button
            variant="subtle"
            leftSection={<IconChevronLeft size={18} />}
            onClick={handleGoBack}
            style={{ color: '#667eea' }}
          >
            Back
          </Button>
          
          <Breadcrumbs>
            {breadcrumbItems.map((item, index) => (
              <Anchor
                key={index}
                onClick={() => item.href !== '#' && navigate(item.href)}
                style={{
                  color: index === breadcrumbItems.length - 1 ? '#ffd700' : '#666',
                  textDecoration: 'none',
                  fontSize: '14px',
                  textTransform: 'capitalize'
                }}
              >
                {item.title}
              </Anchor>
            ))}
          </Breadcrumbs>
        </Group>
      </Container>

      <Container size="xl" pb="xl">
        <Grid gutter="xl">
          {/* Product Images */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Paper
              p="lg"
              radius="lg"
              style={{
                background: 'white',
                border: '1px solid #e9ecef',
                position: 'sticky',
                top: '120px'
              }}
            >
              {hasDiscount && (
                <Badge
                  size="lg"
                  style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    zIndex: 10,
                    background: '#ff4757',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 700,
                    borderRadius: '20px',
                    padding: '8px 16px'
                  }}
                >
                  -{Math.round(product.discountPercentage)}% OFF
                </Badge>
              )}
              
              <ProductImageCarousel images={product.images || []} />
              
              {/* Quick Actions */}
              <Group justify="center" mt="lg" gap="md">
                <ActionIcon
                  size="xl"
                  variant="outline"
                  color="red"
                  onClick={handleWishlistToggle}
                  style={{
                    borderColor: '#ff4757',
                    color: isInWishlist ? '#ff4757' : '#ccc'
                  }}
                >
                  {isInWishlist ? <IconHeartFilled size={24} /> : <IconHeart size={24} />}
                </ActionIcon>
                
                <ActionIcon
                  size="xl"
                  variant="outline"
                  color="blue"
                  style={{
                    borderColor: '#667eea',
                    color: '#667eea'
                  }}
                >
                  <IconShare size={24} />
                </ActionIcon>
              </Group>
            </Paper>
          </Grid.Col>

          {/* Product Info */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Paper
              p="xl"
              radius="lg"
              style={{
                background: 'white',
                border: '1px solid #e9ecef'
              }}
            >
              <Stack gap="lg">
                {/* Brand & Title */}
                <div>
                  {product.brand && (
                    <Text
                      style={{
                        color: '#ffd700',
                        fontSize: '14px',
                        fontWeight: 600,
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        marginBottom: '8px'
                      }}
                    >
                      {product.brand}
                    </Text>
                  )}
                  
                  <Title
                    order={1}
                    style={{
                      fontSize: '2.5rem',
                      fontWeight: 700,
                      color: '#1a1a1a',
                      lineHeight: 1.2,
                      marginBottom: '16px'
                    }}
                  >
                    {product.title}
                  </Title>
                  
                  <Group gap="md" align="center">
                    <Rating value={product.rating} fractions={2} readOnly size="lg" />
                    <Text size="lg" style={{ color: '#666' }}>
                      ({product.rating}) 
                    </Text>
                    <Badge
                      variant="light"
                      color="green"
                      style={{ marginLeft: '8px' }}
                    >
                      {product.rating >= 4.5 ? 'Best Seller' : 'Popular'}
                    </Badge>
                  </Group>
                </div>

                {/* Price */}
                <div>
                  <Group gap="md" align="center">
                    {hasDiscount ? (
                      <>
                        <Text
                          style={{
                            fontSize: '2.5rem',
                            fontWeight: 800,
                            color: '#ff4757'
                          }}
                        >
                          ${discountedPrice.toFixed(2)}
                        </Text>
                        <Text
                          style={{
                            fontSize: '1.5rem',
                            textDecoration: 'line-through',
                            color: '#999'
                          }}
                        >
                          ${product.price.toFixed(2)}
                        </Text>
                        <Badge
                          size="lg"
                          style={{
                            background: '#ff4757',
                            color: 'white',
                            fontSize: '14px'
                          }}
                        >
                          Save ${(product.price - discountedPrice).toFixed(2)}
                        </Badge>
                      </>
                    ) : (
                      <Text
                        style={{
                          fontSize: '2.5rem',
                          fontWeight: 800,
                          color: '#1a1a1a'
                        }}
                      >
                        ${product.price.toFixed(2)}
                      </Text>
                    )}
                  </Group>
                  
                  <Text size="sm" style={{ color: '#666', marginTop: '8px' }}>
                    Inclusive of all taxes. Free shipping on orders over $99.
                  </Text>
                </div>

                {/* Stock Status */}
                <Group gap="md">
                  {inStock ? (
                    <Group gap="xs">
                      <IconCheck size={18} color="#28a745" />
                      <Text style={{ color: '#28a745', fontWeight: 600 }}>
                        In Stock ({product.stock} available)
                      </Text>
                    </Group>
                  ) : (
                    <Text style={{ color: '#ff4757', fontWeight: 600 }}>
                      Out of Stock
                    </Text>
                  )}
                </Group>

                <Divider />

                {/* Quantity & Actions */}
                <div>
                  <Text fw={600} mb="md" size="lg" style={{ color: '#1a1a1a' }}>
                    Quantity
                  </Text>
                  
                  <Group gap="lg" align="flex-start">
                    <Group gap="xs">
                      <ActionIcon
                        variant="outline"
                        size="lg"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1}
                        style={{
                          borderColor: '#667eea',
                          color: '#667eea'
                        }}
                      >
                        <IconMinus size={18} />
                      </ActionIcon>
                      
                      <Text
                        style={{
                          fontSize: '18px',
                          fontWeight: 600,
                          minWidth: '60px',
                          textAlign: 'center',
                          padding: '8px 16px',
                          border: '1px solid #e9ecef',
                          borderRadius: '8px'
                        }}
                      >
                        {quantity}
                      </Text>
                      
                      <ActionIcon
                        variant="outline"
                        size="lg"
                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                        disabled={quantity >= product.stock}
                        style={{
                          borderColor: '#667eea',
                          color: '#667eea'
                        }}
                      >
                        <IconPlus size={18} />
                      </ActionIcon>
                    </Group>
                  </Group>
                </div>

                {/* Action Buttons */}
                <Stack gap="md">
                  <Button
                    size="xl"
                    leftSection={<IconShoppingCart size={20} />}
                    onClick={handleBuyNow}
                    disabled={!inStock}
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      border: 'none',
                      fontWeight: 700,
                      borderRadius: '12px',
                      padding: '16px 32px',
                      fontSize: '16px',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}
                  >
                    Buy Now
                  </Button>
                  
                  <Button
                    size="xl"
                    variant="outline"
                    leftSection={<IconShoppingCart size={20} />}
                    onClick={handleAddToCart}
                    disabled={!inStock}
                    style={{
                      borderColor: '#667eea',
                      color: '#667eea',
                      fontWeight: 700,
                      borderRadius: '12px',
                      padding: '16px 32px',
                      fontSize: '16px',
                      borderWidth: '2px'
                    }}
                  >
                    Add to Cart
                  </Button>
                </Stack>

                {/* Features */}
                <Paper p="lg" radius="md" style={{ background: '#f8f9fa', border: '1px solid #e9ecef' }}>
                  <SimpleGrid cols={1} spacing="md">
                    <Group gap="md">
                      <IconTruck size={24} color="#28a745" />
                      <div>
                        <Text fw={600} style={{ color: '#1a1a1a' }}>Free Shipping</Text>
                        <Text size="sm" style={{ color: '#666' }}>On orders over $99</Text>
                      </div>
                    </Group>
                    
                    <Group gap="md">
                      <IconShield size={24} color="#007bff" />
                      <div>
                        <Text fw={600} style={{ color: '#1a1a1a' }}>Secure Payment</Text>
                        <Text size="sm" style={{ color: '#666' }}>100% secure checkout</Text>
                      </div>
                    </Group>
                    
                    <Group gap="md">
                      <IconRefresh size={24} color="#ffc107" />
                      <div>
                        <Text fw={600} style={{ color: '#1a1a1a' }}>Easy Returns</Text>
                        <Text size="sm" style={{ color: '#666' }}>30-day return policy</Text>
                      </div>
                    </Group>
                  </SimpleGrid>
                </Paper>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>

        {/* Product Details Tabs */}
        <Paper
          mt="xl"
          p="xl"
          radius="lg"
          style={{
            background: 'white',
            border: '1px solid #e9ecef'
          }}
        >
          <Tabs value={activeTab} onChange={setActiveTab}>
            <Tabs.List grow>
              <Tabs.Tab value="description" style={{ fontSize: '16px', fontWeight: 600 }}>
                Description
              </Tabs.Tab>
              <Tabs.Tab value="specifications" style={{ fontSize: '16px', fontWeight: 600 }}>
                Specifications
              </Tabs.Tab>
              <Tabs.Tab value="reviews" style={{ fontSize: '16px', fontWeight: 600 }}>
                Reviews
              </Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="description" pt="xl">
              <Text size="lg" style={{ lineHeight: 1.7, color: '#444' }}>
                {product.description || 'No description available for this product.'}
              </Text>
            </Tabs.Panel>

            <Tabs.Panel value="specifications" pt="xl">
              <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
                <div>
                  <Text fw={600} mb="sm" style={{ color: '#1a1a1a' }}>Category</Text>
                  <Text style={{ color: '#666', textTransform: 'capitalize' }}>{product.category}</Text>
                </div>
                <div>
                  <Text fw={600} mb="sm" style={{ color: '#1a1a1a' }}>Brand</Text>
                  <Text style={{ color: '#666' }}>{product.brand || 'Not specified'}</Text>
                </div>
                <div>
                  <Text fw={600} mb="sm" style={{ color: '#1a1a1a' }}>SKU</Text>
                  <Text style={{ color: '#666' }}>SKU-{product.id}</Text>
                </div>
                <div>
                  <Text fw={600} mb="sm" style={{ color: '#1a1a1a' }}>Availability</Text>
                  <Text style={{ color: inStock ? '#28a745' : '#ff4757' }}>
                    {inStock ? `${product.stock} in stock` : 'Out of stock'}
                  </Text>
                </div>
              </SimpleGrid>
            </Tabs.Panel>

            <Tabs.Panel value="reviews" pt="xl">
              <Stack gap="lg">
                <Group justify="space-between" align="center">
                  <div>
                    <Group gap="md" align="center">
                      <Text size="xl" fw={700} style={{ color: '#1a1a1a' }}>
                        {product.rating}
                      </Text>
                      <Rating value={product.rating} fractions={2} readOnly size="lg" />
                      <Text style={{ color: '#666' }}>Based on customer reviews</Text>
                    </Group>
                  </div>
                </Group>
                
                <Text style={{ color: '#666' }}>
                  Customer reviews are not available in this demo version.
                </Text>
              </Stack>
            </Tabs.Panel>
          </Tabs>
        </Paper>

        {/* Related Products */}
        {relatedProducts?.products && relatedProducts.products.length > 0 && (
          <div style={{ marginTop: '80px' }}>
            <Title
              order={2}
              style={{
                fontSize: '2.5rem',
                fontWeight: 700,
                textAlign: 'center',
                marginBottom: '60px',
                color: '#1a1a1a'
              }}
            >
              Related Products
            </Title>
            
            <ProductGrid
              products={relatedProducts.products.filter(p => p.id !== product.id)}
              isLoading={false}
            />
          </div>
        )}
      </Container>
    </div>
  );
};

export default ProductDetailPage;