import React from 'react';
import {
  Container,
  Title,
  Stack,
  Group,
  Text,
  Button,
  Divider,
  Grid,
  Paper,
  Center,
  Box,
  Badge,
  Alert,
  Flex,
  Card,
  SimpleGrid,
  ActionIcon
} from '@mantine/core';
import {
  IconShoppingCart,
  IconShoppingBag,
  IconTruck,
  IconShield,
  IconRefresh,
  IconInfoCircle,
  IconTrash,
  IconHeart,
  IconArrowRight
} from '@tabler/icons-react';
import { useCart } from '../hooks/useCart';
import { CartItem } from '../components/CartItem';
import { useNavigate } from 'react-router-dom';

const CartPage: React.FC = () => {
  const { items, total, itemCount, isEmpty, clearCart, isClearing } = useCart();
  const navigate = useNavigate();

  const handleContinueShopping = () => {
    navigate('/');
  };

  const handleClearCart = async () => {
    await clearCart();
  };

  const handleCheckout = () => {
    // TODO: Implement checkout functionality
    console.log('Checkout clicked - to be implemented');
  };

  // Calculate shipping and tax (mock values)
  const subtotal = total;
  const shipping = total > 99 ? 0 : 12.99;
  const tax = subtotal * 0.08; // 8% tax
  const finalTotal = subtotal + shipping + tax;

  const EmptyCartContent = () => (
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
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '50%',
          width: '120px',
          height: '120px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <IconShoppingCart size={60} color="white" />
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
            Your Cart is Empty
          </Title>
          <Text
            size="lg"
            style={{
              color: '#666',
              maxWidth: '400px',
              lineHeight: 1.6
            }}
          >
            Looks like you haven't added any items to your cart yet. 
            Start shopping to fill it up!
          </Text>
        </div>

        <Button
          size="xl"
          rightSection={<IconArrowRight size={20} />}
          onClick={handleContinueShopping}
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            fontWeight: 700,
            borderRadius: '50px',
            padding: '16px 40px',
            fontSize: '16px',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}
        >
          Start Shopping
        </Button>
      </Stack>
    </Paper>
  );

  if (isEmpty()) {
    return (
      <div style={{ background: '#f8f9fa', minHeight: '100vh', paddingTop: '60px' }}>
        <Container size="xl">
          <EmptyCartContent />
        </Container>
      </div>
    );
  }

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
                Shopping Cart
              </Title>
              <Text
                size="lg"
                style={{
                  color: '#ccc',
                  fontSize: '18px'
                }}
              >
                Review your items and proceed to checkout
              </Text>
            </div>
            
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
          </Group>
        </Container>
      </section>

      <Container size="xl" py="xl">
        <Grid gutter="xl">
          {/* Cart Items */}
          <Grid.Col span={{ base: 12, lg: 8 }}>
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
                  Cart Items
                </Title>
                <Button
                  variant="subtle"
                  color="red"
                  leftSection={<IconTrash size={16} />}
                  onClick={handleClearCart}
                  loading={isClearing}
                  style={{ color: '#ff4757' }}
                >
                  Clear Cart
                </Button>
              </Group>

              <Stack gap="lg">
                {items.map((item, index) => (
                  <div key={item.product.id}>
                    <CartItem item={item} />
                    <Divider style={{ marginTop: '20px' }} />
                  </div>
                ))}
              </Stack>
            </Paper>

            {/* Continue Shopping */}
            <Group justify="space-between" mt="lg">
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
            </Group>
          </Grid.Col>

          {/* Order Summary */}
          <Grid.Col span={{ base: 12, lg: 4 }}>
            <Stack gap="lg">
              {/* Order Summary Card */}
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
                <Title order={3} mb="lg" style={{ color: '#1a1a1a', fontWeight: 700 }}>
                  Order Summary
                </Title>

                <Stack gap="md">
                  <Group justify="space-between">
                    <Text style={{ color: '#666' }}>Subtotal ({itemCount} items)</Text>
                    <Text fw={600} style={{ color: '#1a1a1a' }}>${subtotal.toFixed(2)}</Text>
                  </Group>

                  <Group justify="space-between">
                    <Text style={{ color: '#666' }}>Shipping</Text>
                    <Text fw={600} style={{ color: shipping === 0 ? '#28a745' : '#1a1a1a' }}>
                      {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                    </Text>
                  </Group>

                  <Group justify="space-between">
                    <Text style={{ color: '#666' }}>Tax</Text>
                    <Text fw={600} style={{ color: '#1a1a1a' }}>${tax.toFixed(2)}</Text>
                  </Group>

                  <Divider />

                  <Group justify="space-between">
                    <Text size="lg" fw={700} style={{ color: '#1a1a1a' }}>Total</Text>
                    <Text size="xl" fw={800} style={{ color: '#1a1a1a' }}>
                      ${finalTotal.toFixed(2)}
                    </Text>
                  </Group>

                  {shipping > 0 && (
                    <Alert
                      icon={<IconInfoCircle size={16} />}
                      color="blue"
                      variant="light"
                      style={{ fontSize: '14px' }}
                    >
                      Add ${(99 - subtotal).toFixed(2)} more for FREE shipping!
                    </Alert>
                  )}

                  <Button
                    size="xl"
                    fullWidth
                    onClick={handleCheckout}
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      border: 'none',
                      fontWeight: 700,
                      borderRadius: '12px',
                      padding: '16px',
                      fontSize: '16px',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginTop: '20px'
                    }}
                  >
                    Proceed to Checkout
                  </Button>
                </Stack>
              </Paper>

              {/* Benefits Card */}
              <Paper
                p="lg"
                radius="lg"
                style={{
                  background: '#f8f9fa',
                  border: '1px solid #e9ecef'
                }}
              >
                <Title order={4} mb="md" style={{ color: '#1a1a1a' }}>
                  Why Shop With Us?
                </Title>
                
                <Stack gap="md">
                  <Group gap="md">
                    <IconTruck size={24} color="#28a745" />
                    <div>
                      <Text fw={600} size="sm" style={{ color: '#1a1a1a' }}>Free Shipping</Text>
                      <Text size="xs" style={{ color: '#666' }}>On orders over $99</Text>
                    </div>
                  </Group>
                  
                  <Group gap="md">
                    <IconShield size={24} color="#007bff" />
                    <div>
                      <Text fw={600} size="sm" style={{ color: '#1a1a1a' }}>Secure Payment</Text>
                      <Text size="xs" style={{ color: '#666' }}>SSL encrypted checkout</Text>
                    </div>
                  </Group>
                  
                  <Group gap="md">
                    <IconRefresh size={24} color="#ffc107" />
                    <div>
                      <Text fw={600} size="sm" style={{ color: '#1a1a1a' }}>Easy Returns</Text>
                      <Text size="xs" style={{ color: '#666' }}>30-day return policy</Text>
                    </div>
                  </Group>
                </Stack>
              </Paper>

              {/* Promo Code */}
              <Paper
                p="lg"
                radius="lg"
                style={{
                  background: 'white',
                  border: '1px solid #e9ecef'
                }}
              >
                <Title order={4} mb="md" style={{ color: '#1a1a1a' }}>
                  Promo Code
                </Title>
                <Text size="sm" style={{ color: '#666', marginBottom: '12px' }}>
                  Have a discount code? Enter it here:
                </Text>
                <Group gap="xs">
                  <input
                    style={{
                      flex: 1,
                      padding: '10px 12px',
                      border: '1px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}
                    placeholder="Enter code"
                  />
                  <Button
                    variant="outline"
                    style={{
                      borderColor: '#667eea',
                      color: '#667eea'
                    }}
                  >
                    Apply
                  </Button>
                </Group>
              </Paper>
            </Stack>
          </Grid.Col>
        </Grid>
      </Container>
    </div>
  );
};

export default CartPage;