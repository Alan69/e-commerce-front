import React from 'react';
import { Container, Grid, Card, Text, Button, Image, Badge, Group, Stack, Title, Skeleton, SimpleGrid, Paper, Overlay } from '@mantine/core';
import { Carousel } from '@mantine/carousel';
import { IconArrowRight, IconShoppingCart, IconStar, IconTruck, IconShield, IconRefresh, IconHeart, IconEye } from '@tabler/icons-react';
import { Link, useNavigate } from 'react-router-dom';
import { useGetProductsQuery, useGetProductsByCategoryQuery } from '../store/products/products.api';
import { useGetCategoriesQuery } from '../store/categories/categories.api';
import ProductCard from '../components/ProductCard';
import '@mantine/carousel/styles.css';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  
  // Fetch featured products (first 8 products)
  const { data: featuredProductsData, isLoading: featuredLoading } = useGetProductsQuery({
    limit: 8,
    skip: 0,
    sortBy: 'rating',
    order: 'desc'
  });

  // Fetch categories for navigation cards
  const { data: categories, isLoading: categoriesLoading } = useGetCategoriesQuery();

  // Fetch products for carousel (top rated products)
  const { data: carouselProductsData, isLoading: carouselLoading } = useGetProductsQuery({
    limit: 12,
    skip: 0,
    sortBy: 'rating',
    order: 'desc'
  });

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  const handleCategoryClick = (categorySlug: string) => {
    navigate(`/category/${categorySlug}`);
  };

  return (
    <div style={{ background: '#fff' }}>
      {/* Hero Slider Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '70vh',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.4)',
          zIndex: 1
        }} />
        
        <Container size="xl" style={{ position: 'relative', zIndex: 2, height: '70vh' }}>
          <Grid align="center" style={{ height: '100%' }}>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Stack gap="xl" style={{ color: 'white', paddingTop: '60px' }}>
                <div>
                  <Text 
                    style={{
                      fontSize: '18px',
                      fontWeight: 500,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      marginBottom: '20px',
                      opacity: 0.9
                    }}
                  >
                    New Collection 2024
                  </Text>
                  <Title 
                    order={1} 
                    style={{
                      fontSize: '4.5rem',
                      fontWeight: 800,
                      lineHeight: 1.1,
                      marginBottom: '30px',
                      textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                    }}
                  >
                    Fashion
                    <br />
                    <span style={{ color: '#ffd700' }}>Redefined</span>
                  </Title>
                  <Text 
                    style={{ 
                      fontSize: '20px',
                      lineHeight: 1.6,
                      marginBottom: '40px',
                      opacity: 0.9,
                      maxWidth: '90%'
                    }}
                  >
                    Discover the latest trends in fashion with our premium collection. 
                    Style meets comfort in every piece.
                  </Text>
                </div>
                <Group gap="lg">
                  <Button
                    size="xl"
                    style={{
                      background: '#ffd700',
                      color: '#333',
                      border: 'none',
                      padding: '18px 40px',
                      fontSize: '16px',
                      fontWeight: 700,
                      borderRadius: '50px',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      boxShadow: '0 8px 25px rgba(255, 215, 0, 0.3)'
                    }}
                    rightSection={<IconArrowRight size={20} />}
                    onClick={() => navigate('/category/womens-clothing')}
                  >
                    Shop Now
                  </Button>
                  <Button
                    size="xl"
                    variant="outline"
                    style={{
                      borderColor: 'white',
                      color: 'white',
                      padding: '18px 40px',
                      fontSize: '16px',
                      fontWeight: 700,
                      borderRadius: '50px',
                      borderWidth: '2px',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}
                    onClick={() => navigate('/category/mens-clothing')}
                  >
                    Explore
                  </Button>
                </Group>
              </Stack>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <div style={{ 
                position: 'relative',
                height: '500px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Image
                  src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=500&fit=crop&auto=format"
                  alt="Fashion Model"
                  style={{
                    maxHeight: '500px',
                    borderRadius: '20px',
                    objectFit: 'cover',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: '#ff6b6b',
                  color: 'white',
                  padding: '15px 25px',
                  borderRadius: '50px',
                  fontSize: '18px',
                  fontWeight: 700,
                  boxShadow: '0 8px 25px rgba(255, 107, 107, 0.4)'
                }}>
                  Up to 50% OFF
                </div>
              </div>
            </Grid.Col>
          </Grid>
        </Container>
      </section>

      {/* Features Strip */}
      <section style={{ 
        background: '#1a1a1a',
        color: 'white',
        padding: '30px 0'
      }}>
        <Container size="xl">
          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xl">
            {[
              { icon: IconTruck, title: 'Free Shipping', desc: 'On orders over $99' },
              { icon: IconShield, title: 'Secure Payment', desc: 'Safe & secure checkout' },
              { icon: IconRefresh, title: 'Easy Returns', desc: '30 days return policy' },
              { icon: IconStar, title: 'Premium Quality', desc: 'Guaranteed satisfaction' }
            ].map((feature, index) => (
              <Group key={index} gap="md" align="center">
                <div style={{
                  background: '#ffd700',
                  borderRadius: '50%',
                  width: '60px',
                  height: '60px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <feature.icon size={28} style={{ color: '#1a1a1a' }} />
                </div>
                <div>
                  <Text style={{ fontWeight: 600, fontSize: '16px', marginBottom: '4px' }}>
                    {feature.title}
                  </Text>
                  <Text style={{ color: '#ccc', fontSize: '14px' }}>
                    {feature.desc}
                  </Text>
                </div>
              </Group>
            ))}
          </SimpleGrid>
        </Container>
      </section>

      {/* Categories Section */}
      <section style={{ padding: '100px 0', background: '#f8f9fa' }}>
        <Container size="xl">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <Text style={{
              color: '#ffd700',
              fontSize: '16px',
              fontWeight: 600,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '15px'
            }}>
              Shop Categories
            </Text>
            <Title 
              order={2} 
              style={{
                fontSize: '3.5rem',
                fontWeight: 800,
                color: '#1a1a1a',
                marginBottom: '20px'
              }}
            >
              Explore Our Collections
            </Title>
            <Text 
              size="lg" 
              style={{ 
                color: '#666',
                maxWidth: '600px',
                margin: '0 auto',
                fontSize: '18px',
                lineHeight: 1.6
              }}
            >
              Discover premium fashion across all categories
            </Text>
          </div>

          {categoriesLoading ? (
            <SimpleGrid cols={{ base: 2, sm: 3, md: 4, lg: 6 }} spacing="xl">
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton key={index} height={300} radius="lg" />
              ))}
            </SimpleGrid>
          ) : (
            <SimpleGrid cols={{ base: 2, sm: 3, md: 4, lg: 6 }} spacing="xl">
              {categories?.slice(0, 6).map((category, index) => {
                const categoryImages = [
                  'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=400&fit=crop',
                  'https://images.unsplash.com/photo-1506629905720-406399a53e58?w=300&h=400&fit=crop',
                  'https://images.unsplash.com/photo-1505022610485-0249ba5b3675?w=300&h=400&fit=crop',
                  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=400&fit=crop',
                  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=400&fit=crop',
                  'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=400&fit=crop'
                ];
                
                return (
                  <div
                    key={category.slug}
                    style={{
                      cursor: 'pointer',
                      position: 'relative',
                      borderRadius: '20px',
                      overflow: 'hidden',
                      height: '300px',
                      transition: 'all 0.4s ease',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                    }}
                    className="hover:scale-105 hover:shadow-xl"
                    onClick={() => handleCategoryClick(category.slug)}
                  >
                    <Image
                      src={categoryImages[index]}
                      alt={category.name}
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover'
                      }}
                    />
                    <Overlay
                      gradient="linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, .85) 90%)"
                      opacity={0.8}
                    />
                    <div style={{
                      position: 'absolute',
                      bottom: '20px',
                      left: '20px',
                      right: '20px',
                      color: 'white',
                      textAlign: 'center'
                    }}>
                      <Text
                        style={{
                          fontWeight: 700,
                          fontSize: '18px',
                          textTransform: 'capitalize',
                          textShadow: '1px 1px 2px rgba(0,0,0,0.8)'
                        }}
                      >
                        {category.name}
                      </Text>
                    </div>
                  </div>
                );
              })}
            </SimpleGrid>
          )}
        </Container>
      </section>

      {/* Featured Products - Compact */}
      <section style={{ padding: '40px 0', background: '#fff' }}>
        <Container size="xl">
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <Text style={{
              color: '#ffd700',
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}>
              Featured Products
            </Text>
            <Title 
              order={2} 
              style={{
                fontSize: '2.5rem',
                fontWeight: 800,
                color: '#1a1a1a',
                marginBottom: '15px'
              }}
            >
              Trending Now
            </Title>
            <Text 
              size="md" 
              style={{ 
                color: '#666',
                maxWidth: '500px',
                margin: '0 auto',
                fontSize: '16px',
                lineHeight: 1.5
              }}
            >
              Handpicked products that define style and quality
            </Text>
          </div>

          {featuredLoading ? (
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px',
              marginBottom: '30px'
            }}>
              {Array.from({ length: 10 }).map((_, index) => (
                <Skeleton key={index} height={300} radius="lg" />
              ))}
            </div>
          ) : (
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px',
              marginBottom: '30px'
            }}>
              {featuredProductsData?.products.slice(0, 10).map((product) => (
                <div key={product.id} style={{ maxWidth: '260px', margin: '0 auto', width: '100%' }}>
                  <ProductCard
                    product={product}
                    onProductClick={handleProductClick}
                  />
                </div>
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <Button
              size="lg"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '14px 40px',
                fontSize: '15px',
                fontWeight: 600,
                borderRadius: '25px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                boxShadow: '0 6px 20px rgba(102, 126, 234, 0.25)'
              }}
              onClick={() => navigate('/category/electronics')}
            >
              View All Products
            </Button>
          </div>
        </Container>
      </section>

      {/* Newsletter Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        color: 'white',
        padding: '100px 0'
      }}>
        <Container size="xl">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
            <Title 
              order={2} 
              style={{
                fontSize: '3rem',
                fontWeight: 800,
                marginBottom: '20px'
              }}
            >
              Stay in the Loop
            </Title>
            <Text 
              style={{ 
                fontSize: '18px',
                opacity: 0.8,
                marginBottom: '40px',
                lineHeight: 1.6
              }}
            >
              Subscribe to our newsletter and be the first to know about new arrivals, 
              exclusive offers, and fashion insights.
            </Text>
            <Group justify="center" gap="lg">
              <Button
                size="xl"
                style={{
                  background: '#ffd700',
                  color: '#1a1a1a',
                  border: 'none',
                  padding: '18px 40px',
                  fontSize: '16px',
                  fontWeight: 700,
                  borderRadius: '50px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  boxShadow: '0 8px 25px rgba(255, 215, 0, 0.3)'
                }}
              >
                Subscribe Now
              </Button>
            </Group>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default HomePage;