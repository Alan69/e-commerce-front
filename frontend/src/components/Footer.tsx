import React from 'react';
import {
  Container,
  Grid,
  Text,
  Group,
  Stack,
  Anchor,
  Divider,
  ActionIcon,
  Image,
  Paper,
  Title,
  Badge
} from '@mantine/core';
import {
  IconBrandFacebook,
  IconBrandTwitter,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconMail,
  IconPhone,
  IconMapPin,
  IconShoppingBag,
  IconCreditCard,
  IconTruck,
  IconShield
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ 
      background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
      color: 'white',
      marginTop: 'auto'
    }}>
      {/* Main Footer Content */}
      <Container size="xl" py="xl">
        <Grid gutter="xl">
          {/* Brand Section */}
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Stack gap="lg">
              <Group gap="sm">
                <div style={{
                  width: '50px',
                  height: '50px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <IconShoppingBag size={24} color="white" />
                </div>
        <div>
                  <Text 
                    style={{ 
                      fontSize: '1.8rem',
                      fontWeight: 800,
                      color: 'white'
                    }}
                  >
                    ShopHub
                  </Text>
                  <Text 
                    style={{ 
                      fontSize: '11px',
                      color: '#ffd700',
                      fontWeight: 600,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      marginTop: '-2px'
                    }}
                  >
                    Premium Store
                  </Text>
                </div>
              </Group>
              
              <Text style={{ color: '#ccc', lineHeight: 1.6 }}>
                Your premium shopping destination offering curated products 
                from trusted brands worldwide. Experience quality, style, and 
                exceptional service in every purchase.
              </Text>
              
              <Group gap="md">
                <ActionIcon
                  size="lg"
                  variant="outline"
                  style={{
                    borderColor: '#667eea',
                    color: '#667eea'
                  }}
                  className="hover:bg-blue-600 hover:border-blue-600 hover:text-white"
                >
                  <IconBrandFacebook size={20} />
                </ActionIcon>
                <ActionIcon
                  size="lg"
                  variant="outline"
                  style={{
                    borderColor: '#667eea',
                    color: '#667eea'
                  }}
                  className="hover:bg-blue-400 hover:border-blue-400 hover:text-white"
                >
                  <IconBrandTwitter size={20} />
                </ActionIcon>
                <ActionIcon
                  size="lg"
                  variant="outline"
                  style={{
                    borderColor: '#667eea',
                    color: '#667eea'
                  }}
                  className="hover:bg-pink-600 hover:border-pink-600 hover:text-white"
                >
                  <IconBrandInstagram size={20} />
                </ActionIcon>
                <ActionIcon
                  size="lg"
                  variant="outline"
                  style={{
                    borderColor: '#667eea',
                    color: '#667eea'
                  }}
                  className="hover:bg-blue-700 hover:border-blue-700 hover:text-white"
                >
                  <IconBrandLinkedin size={20} />
                </ActionIcon>
              </Group>
            </Stack>
          </Grid.Col>

          {/* Quick Links */}
          <Grid.Col span={{ base: 12, sm: 6, md: 2 }}>
            <Title order={4} mb="md" style={{ color: '#ffd700', fontSize: '18px' }}>
              Quick Links
            </Title>
            <Stack gap="xs">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Blog', href: '/blog' },
                { label: 'Careers', href: '/careers' }
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  style={{
                    color: '#ccc',
                    textDecoration: 'none',
                    fontSize: '14px',
                    transition: 'color 0.3s ease'
                  }}
                  className="hover:text-yellow-400"
                >
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid.Col>

          {/* Categories */}
          <Grid.Col span={{ base: 12, sm: 6, md: 2 }}>
            <Title order={4} mb="md" style={{ color: '#ffd700', fontSize: '18px' }}>
              Categories
            </Title>
            <Stack gap="xs">
              {[
                { label: 'Beauty', href: '/category/beauty' },
                { label: 'Fashion', href: '/category/womens-clothing' },
                { label: 'Electronics', href: '/category/laptops' },
                { label: 'Home & Garden', href: '/category/home-decoration' },
                { label: 'Sports', href: '/category/sports-accessories' },
                { label: 'Automotive', href: '/category/motorcycle' }
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  style={{
                    color: '#ccc',
                    textDecoration: 'none',
                    fontSize: '14px',
                    transition: 'color 0.3s ease'
                  }}
                  className="hover:text-yellow-400"
                >
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid.Col>

          {/* Customer Service */}
          <Grid.Col span={{ base: 12, sm: 6, md: 2 }}>
            <Title order={4} mb="md" style={{ color: '#ffd700', fontSize: '18px' }}>
              Customer Service
            </Title>
            <Stack gap="xs">
              {[
                { label: 'My Account', href: '/account' },
                { label: 'Order Tracking', href: '/track-order' },
                { label: 'Shipping Info', href: '/shipping' },
                { label: 'Returns', href: '/returns' },
                { label: 'Size Guide', href: '/size-guide' },
                { label: 'Support', href: '/support' }
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  style={{
                    color: '#ccc',
                    textDecoration: 'none',
                    fontSize: '14px',
                    transition: 'color 0.3s ease'
                  }}
                  className="hover:text-yellow-400"
                >
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid.Col>

          {/* Contact Info */}
          <Grid.Col span={{ base: 12, sm: 6, md: 2 }}>
            <Title order={4} mb="md" style={{ color: '#ffd700', fontSize: '18px' }}>
              Contact Info
            </Title>
            <Stack gap="md">
              <Group gap="xs" align="flex-start">
                <IconMapPin size={16} style={{ color: '#667eea', marginTop: '2px' }} />
                <Text size="sm" style={{ color: '#ccc', lineHeight: 1.4 }}>
                  123 Fashion Ave,
                  <br />New York, NY 10001
                </Text>
              </Group>
              
              <Group gap="xs">
                <IconPhone size={16} style={{ color: '#667eea' }} />
                <Text size="sm" style={{ color: '#ccc' }}>
                  +1 (555) 123-4567
                </Text>
              </Group>
              
              <Group gap="xs">
                <IconMail size={16} style={{ color: '#667eea' }} />
                <Text size="sm" style={{ color: '#ccc' }}>
                  hello@shophub.com
                </Text>
              </Group>
              
              <Paper
                p="sm"
                radius="md"
                style={{
                  background: 'rgba(102, 126, 234, 0.1)',
                  border: '1px solid rgba(102, 126, 234, 0.3)'
                }}
              >
                <Text size="xs" style={{ color: '#ffd700', fontWeight: 600 }}>
                  Customer Support
                </Text>
                <Text size="xs" style={{ color: '#ccc' }}>
                  Mon-Fri: 9AM-6PM EST
                </Text>
              </Paper>
            </Stack>
          </Grid.Col>
        </Grid>

        {/* Features Banner */}
        <Paper
          mt="xl"
          p="lg"
          radius="lg"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <Grid>
            <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
              <Group gap="md">
                <div style={{
                  background: '#28a745',
                  borderRadius: '50%',
                  width: '50px',
                  height: '50px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <IconTruck size={24} color="white" />
        </div>
        <div>
                  <Text fw={600} style={{ color: 'white' }}>Free Shipping</Text>
                  <Text size="sm" style={{ color: '#ccc' }}>On orders over $99</Text>
                </div>
              </Group>
            </Grid.Col>
            
            <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
              <Group gap="md">
                <div style={{
                  background: '#007bff',
                  borderRadius: '50%',
                  width: '50px',
                  height: '50px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <IconShield size={24} color="white" />
        </div>
        <div>
                  <Text fw={600} style={{ color: 'white' }}>Secure Payment</Text>
                  <Text size="sm" style={{ color: '#ccc' }}>SSL encrypted</Text>
                </div>
              </Group>
            </Grid.Col>
            
            <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
              <Group gap="md">
                <div style={{
                  background: '#ffc107',
                  borderRadius: '50%',
                  width: '50px',
                  height: '50px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <IconCreditCard size={24} color="white" />
        </div>
                <div>
                  <Text fw={600} style={{ color: 'white' }}>Easy Returns</Text>
                  <Text size="sm" style={{ color: '#ccc' }}>30-day policy</Text>
        </div>
              </Group>
            </Grid.Col>
            
            <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
              <Group gap="md">
                <div style={{
                  background: '#17a2b8',
                  borderRadius: '50%',
                  width: '50px',
                  height: '50px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <IconPhone size={24} color="white" />
      </div>
      <div>
                  <Text fw={600} style={{ color: 'white' }}>24/7 Support</Text>
                  <Text size="sm" style={{ color: '#ccc' }}>Always here to help</Text>
      </div>
              </Group>
            </Grid.Col>
          </Grid>
        </Paper>
      </Container>

      <Divider style={{ borderColor: 'rgba(255,255,255,0.1)' }} />

      {/* Bottom Footer */}
      <Container size="xl" py="md">
        <Group justify="space-between" align="center">
          <Text size="sm" style={{ color: '#999' }}>
            © {currentYear} ShopHub. All rights reserved.
          </Text>
          
          <Group gap="lg">
            <Anchor href="#" size="sm" style={{ color: '#999' }}>
              Privacy Policy
            </Anchor>
            <Anchor href="#" size="sm" style={{ color: '#999' }}>
              Terms of Service
            </Anchor>
            <Anchor href="#" size="sm" style={{ color: '#999' }}>
              Cookie Policy
            </Anchor>
          </Group>
        </Group>
      </Container>
    </footer>
  );
};

export default Footer;