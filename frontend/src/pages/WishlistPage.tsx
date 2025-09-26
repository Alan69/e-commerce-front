import React from 'react';
import {
  Container,
  Title,
  Text,
  Button,
  Stack,
  Paper,
  Badge,
  Group,
  Grid,
  ActionIcon,
  Alert
} from '@mantine/core';
import {
  IconHeart,
  IconShoppingCart,
  IconTrash,
  IconArrowRight,
  IconHeartFilled,
  IconInfoCircle
} from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../hooks/useWishlist';
import WishlistGrid from '../components/WishlistGrid';

const WishlistPage: React.FC = () => {
  const { items, itemCount, isEmpty, clearWishlist, isClearing } = useWishlist();
  const navigate = useNavigate();

  const handleContinueShopping = () => {
    navigate('/');
  };

  const handleClearWishlist = async () => {
    await clearWishlist();
  };

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  const EmptyWishlistContent = () => (
    <Paper
      p="xl"
      radius="lg"
      style={{
        textAlign: 'center',
        background: 'white',
        border: '1px solid #e9ecef',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Stack gap="xl" align="center">
        <div style={{
          background: 'linear-gradient(135deg, #ff4757 0%, #ff6b7d 100%)',
          borderRadius: '50%',
          width: '120px',
          height: '120px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <IconHeartFilled size={60} color="white" />
        </div>
        
        <div>
          <Title
            order={2}
            style={{
              fontSize: '2.5rem',
              fontWeight: 700,
              color: '#1a1a1a',
              marginBottom: '16px'
            }}
          >
            Your Wishlist is Empty
          </Title>
          <Text
            size="lg"
            style={{
              color: '#666',
              maxWidth: '400px',
              lineHeight: 1.6
            }}
          >
            Save your favorite items here so you never lose track of what you love. 
            Start browsing and add items to your wishlist!
          </Text>
        </div>

        <Button
          size="xl"
          rightSection={<IconArrowRight size={20} />}
          onClick={handleContinueShopping}
          style={{
            background: 'linear-gradient(135deg, #ff4757 0%, #ff6b7d 100%)',
            border: 'none',
            fontWeight: 700,
            borderRadius: '50px',
            padding: '16px 40px',
            fontSize: '16px',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}
        >
          Discover Products
        </Button>
      </Stack>
    </Paper>
  );

  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh' }}>
      {/* Header Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        color: 'white',
        padding: '80px 0 60px 0'
      }}>
        <Container size="xl">
          <Group justify="space-between" align="center">
            <div>
              <Title
                order={1}
                style={{
                  fontSize: '3.5rem',
                  fontWeight: 800,
                  marginBottom: '16px'
                }}
              >
                My Wishlist
              </Title>
              <Text
                size="lg"
                style={{
                  color: '#ccc',
                  fontSize: '18px'
                }}
              >
                Keep track of products you love and want to buy later
              </Text>
            </div>
            
            {!isEmpty && (
              <Group gap="lg">
                <Badge
                  size="xl"
                  style={{
                    background: '#ffd700',
                    color: '#1a1a1a',
                    fontSize: '16px',
                    padding: '12px 24px'
                  }}
                >
                  {itemCount} {itemCount === 1 ? 'Item' : 'Items'}
                </Badge>
                
                {itemCount > 1 && (
                  <Button
                    variant="outline"
                    color="red"
                    leftSection={<IconTrash size={16} />}
                    onClick={handleClearWishlist}
                    loading={isClearing}
                    style={{
                      borderColor: '#ff4757',
                      color: '#ff4757',
                      borderWidth: '2px'
                    }}
                  >
                    Clear All
                  </Button>
                )}
              </Group>
            )}
          </Group>
        </Container>
      </section>

      <Container size="xl" py="xl">
        {isEmpty ? (
          <EmptyWishlistContent />
        ) : (
          <Stack gap="xl">
            {/* Info Alert */}
            <Alert
              icon={<IconInfoCircle size={16} />}
              color="blue"
              variant="light"
              style={{
                background: 'white',
                border: '1px solid #e3f2fd'
              }}
            >
              <Text size="sm">
                Items in your wishlist are saved for 30 days. Add them to cart to secure your favorites!
              </Text>
            </Alert>

            {/* Wishlist Items */}
            <Paper
              p="xl"
              radius="lg"
              style={{
                background: 'white',
                border: '1px solid #e9ecef'
              }}
            >
              <Group justify="space-between" mb="xl">
                <Title order={3} style={{ color: '#1a1a1a', fontWeight: 700 }}>
                  Saved Items
                </Title>
                
                <Group gap="md">
                  <Text size="sm" style={{ color: '#666' }}>
                    {itemCount} of 50 items saved
                  </Text>
                  <div style={{
                    background: '#f0f0f0',
                    borderRadius: '10px',
                    height: '8px',
                    width: '100px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      background: 'linear-gradient(135deg, #ff4757 0%, #ff6b7d 100%)',
                      height: '100%',
                      width: `${(itemCount / 50) * 100}%`,
                      borderRadius: '10px'
                    }} />
                  </div>
                </Group>
              </Group>

              <WishlistGrid
                items={items}
                onProductClick={handleProductClick}
                isLoading={false}
              />
            </Paper>

            {/* Action Buttons */}
            <Group justify="space-between">
              <Button
                variant="outline"
                size="lg"
                leftSection={<IconArrowRight size={18} style={{ transform: 'rotate(180deg)' }} />}
                onClick={handleContinueShopping}
                style={{
                  borderColor: '#667eea',
                  color: '#667eea',
                  borderWidth: '2px'
                }}
              >
                Continue Shopping
              </Button>

              <Group gap="md">
                <Text size="sm" style={{ color: '#666' }}>
                  Found something you like?
                </Text>
                <Button
                  size="lg"
                  rightSection={<IconShoppingCart size={18} />}
                  onClick={() => navigate('/cart')}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    fontWeight: 600
                  }}
                >
                  View Cart
                </Button>
              </Group>
            </Group>

            {/* Shopping Tips */}
            <Paper
              p="lg"
              radius="lg"
              style={{
                background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                border: '1px solid #e9ecef'
              }}
            >
              <Title order={4} mb="md" style={{ color: '#1a1a1a' }}>
                💡 Shopping Tips
              </Title>
              
              <Grid gutter="md">
                <Grid.Col span={{ base: 12, md: 4 }}>
                  <Group gap="xs">
                    <IconHeart size={16} color="#ff4757" />
                    <Text size="sm" style={{ color: '#666' }}>
                      <strong>Save for Later:</strong> Items stay in your wishlist for 30 days
                    </Text>
                  </Group>
                </Grid.Col>
                
                <Grid.Col span={{ base: 12, md: 4 }}>
                  <Group gap="xs">
                    <IconShoppingCart size={16} color="#667eea" />
                    <Text size="sm" style={{ color: '#666' }}>
                      <strong>Quick Add:</strong> Add multiple items to cart at once
                    </Text>
                  </Group>
                </Grid.Col>
                
                <Grid.Col span={{ base: 12, md: 4 }}>
                  <Group gap="xs">
                    <IconInfoCircle size={16} color="#28a745" />
                    <Text size="sm" style={{ color: '#666' }}>
                      <strong>Price Alerts:</strong> Get notified when prices drop
                    </Text>
                  </Group>
                </Grid.Col>
              </Grid>
            </Paper>
          </Stack>
        )}
      </Container>
    </div>
  );
};

export default WishlistPage;