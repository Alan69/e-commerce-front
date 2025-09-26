import React from 'react';
import { 
  Container, 
  Center, 
  Title, 
  Text, 
  Stack, 
  Card, 
  Group, 
  Badge,
  SimpleGrid,
  ThemeIcon,
  Anchor,
  Divider,
  Paper,
  Grid,
  Image
} from '@mantine/core';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { IconShoppingBag, IconStar, IconUsers, IconShield, IconTruck, IconCreditCard } from '@tabler/icons-react';
import LoginForm from '../components/LoginForm';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnUrl = searchParams.get('returnUrl') || '/';

  const handleLoginSuccess = () => {
    navigate(returnUrl, { replace: true });
  };

  const handleSwitchToRegister = () => {
    alert('Registration not implemented yet. Please use existing credentials from dummyjson.com/users');
  };

  const features = [
    {
      icon: IconStar,
      title: 'Premium Quality',
      description: 'Curated products from trusted brands',
      color: '#ffd700'
    },
    {
      icon: IconUsers,
      title: '10M+ Happy Customers',
      description: 'Join our growing community',
      color: '#28a745'
    },
    {
      icon: IconShield,
      title: 'Secure Shopping',
      description: 'Your data is safe with us',
      color: '#007bff'
    },
    {
      icon: IconTruck,
      title: 'Fast Delivery',
      description: 'Free shipping on orders over $99',
      color: '#17a2b8'
    },
    {
      icon: IconCreditCard,
      title: 'Easy Payments',
      description: 'Multiple payment options available',
      color: '#6f42c1'
    },
    {
      icon: IconShoppingBag,
      title: '24/7 Support',
      description: 'Customer service always available',
      color: '#20c997'
    }
  ];

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      padding: '40px 0'
    }}>
      <Container size="xl">
        <Grid align="center" gutter="xl">
          {/* Left Side - Branding & Features */}
          <Grid.Col span={{ base: 12, lg: 7 }}>
            <Stack gap="xl">
              {/* Brand Header */}
              <div style={{ textAlign: 'center', color: 'white' }}>
                <Group justify="center" gap="lg" mb="lg">
                  <div style={{
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: '20px',
                    padding: '20px',
                    backdropFilter: 'blur(10px)'
                  }}>
                    <IconShoppingBag size={60} color="white" />
                  </div>
                </Group>
                
                <Title 
                  order={1}
                  style={{
                    fontSize: '3.5rem',
                    fontWeight: 800,
                    marginBottom: '16px',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                  }}
                >
                  ShopHub
                </Title>
                
                <Text 
                  style={{
                    fontSize: '14px',
                    fontWeight: 600,
                    letterSpacing: '3px',
                    textTransform: 'uppercase',
                    color: '#ffd700',
                    marginBottom: '30px'
                  }}
                >
                  Premium Store
                </Text>
                
                <Text 
                  size="xl"
                  style={{
                    opacity: 0.9,
                    maxWidth: '600px',
                    margin: '0 auto',
                    lineHeight: 1.6
                  }}
                >
                  Your premium shopping destination with thousands of quality products.
                  Experience luxury shopping with unbeatable prices and exceptional service.
                </Text>
              </div>

              {/* Features Grid */}
              <Paper
                p="xl"
                radius="xl"
                style={{
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}
              >
                <Title 
                  order={3} 
                  mb="lg" 
                  ta="center"
                  style={{
                    color: '#1a1a1a',
                    fontSize: '1.8rem',
                    fontWeight: 700
                  }}
                >
                  Why Choose ShopHub?
                </Title>
                
                <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
                  {features.map((feature, index) => (
                    <Stack key={index} gap="sm" align="center" style={{ textAlign: 'center' }}>
                      <ThemeIcon
                        size={60}
                        radius="xl"
                        style={{
                          background: feature.color,
                          color: 'white'
                        }}
                      >
                        <feature.icon size={30} />
                      </ThemeIcon>
                      
                      <div>
                        <Text 
                          fw={700} 
                          style={{ 
                            color: '#1a1a1a',
                            fontSize: '16px',
                            marginBottom: '4px'
                          }}
                        >
                          {feature.title}
                        </Text>
                        <Text 
                          size="sm" 
                          style={{ 
                            color: '#666',
                            lineHeight: 1.4
                          }}
                        >
                          {feature.description}
                        </Text>
                      </div>
                    </Stack>
                  ))}
                </SimpleGrid>
              </Paper>
            </Stack>
          </Grid.Col>

          {/* Right Side - Login Form */}
          <Grid.Col span={{ base: 12, lg: 5 }}>
            <Center>
              <Paper
                p="xl"
                radius="xl"
                style={{
                  background: 'white',
                  width: '100%',
                  maxWidth: '450px',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}
              >
                <Stack gap="lg">
                  <div style={{ textAlign: 'center' }}>
                    <Title 
                      order={2}
                      style={{
                        color: '#1a1a1a',
                        fontSize: '2rem',
                        fontWeight: 700,
                        marginBottom: '8px'
                      }}
                    >
                      Welcome Back!
                    </Title>
                    <Text 
                      style={{ 
                        color: '#666',
                        fontSize: '16px'
                      }}
                    >
                      Sign in to continue your shopping journey
                    </Text>
                  </div>

                  <LoginForm
                    onLoginSuccess={handleLoginSuccess}
                    onSwitchToRegister={handleSwitchToRegister}
                  />

                  <Divider 
                    label={
                      <Text size="sm" style={{ color: '#999' }}>
                        Demo Credentials
                      </Text>
                    } 
                    labelPosition="center" 
                  />

                  <Paper
                    p="md"
                    radius="md"
                    style={{
                      background: '#f8f9fa',
                      border: '1px solid #e9ecef'
                    }}
                  >
                    <Text size="sm" fw={600} mb="xs" style={{ color: '#1a1a1a' }}>
                      Test Accounts:
                    </Text>
                    <Stack gap="xs">
                      <Group justify="space-between">
                        <Text size="sm" style={{ color: '#666' }}>Account 1:</Text>
                        <Text size="sm" fw={500} style={{ color: '#1a1a1a' }}>emilys / emilyspass</Text>
                      </Group>
                      <Group justify="space-between">
                        <Text size="sm" style={{ color: '#666' }}>Account 2:</Text>
                        <Text size="sm" fw={500} style={{ color: '#1a1a1a' }}>michaelw / michaelwpass</Text>
                      </Group>
                    </Stack>
                  </Paper>

                  <Text 
                    size="xs" 
                    ta="center" 
                    style={{ 
                      color: '#999',
                      lineHeight: 1.4
                    }}
                  >
                    By signing in, you agree to our{' '}
                    <Anchor href="#" style={{ color: '#667eea' }}>Terms of Service</Anchor>
                    {' '}and{' '}
                    <Anchor href="#" style={{ color: '#667eea' }}>Privacy Policy</Anchor>
                  </Text>
                </Stack>
              </Paper>
            </Center>
          </Grid.Col>
        </Grid>
      </Container>
    </div>
  );
};

export default LoginPage;