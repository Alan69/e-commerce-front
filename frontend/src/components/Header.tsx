import React, { useState } from 'react';
import { Group, Badge, ActionIcon, Burger, Drawer, Stack, Text, Button, Indicator, Menu, Avatar, Container } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconUser, IconHeart, IconShoppingCart, IconMenu2, IconLogout, IconLogin, IconSearch } from '@tabler/icons-react';
import NavBar from './NavBar';
import DropdownMenu from './DropdownMenu';
import SearchBar from './SearchBar';
import useGender from '../hooks/useGender';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useGetCategoriesQuery } from '../store/categories/categories.api';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const gender = useGender();
  const { data: categoriesData } = useGetCategoriesQuery();
  const { itemCount: cartItemCount } = useCart();
  const { itemCount: wishlistItemCount } = useWishlist();
  const { isAuthenticated, user, logout } = useAuth();

  const [hoveredCategory, setHoveredCategory] = useState<string | null>();
  const [mobileMenuOpened, { open: openMobileMenu, close: closeMobileMenu }] = useDisclosure(false);

  const handleMouseEnter = (event: React.MouseEvent<HTMLAnchorElement>) => {
    let category: string = (event.target as HTMLElement).dataset.category ?? '';

    if (!category) {
      const elementWithDataCategory = (event.target as HTMLElement).closest('[data-category]');
      if (elementWithDataCategory) {
        category = (elementWithDataCategory as HTMLElement).dataset.category ?? '';
      }
    }

    setHoveredCategory(category);
  };

  const handleMouseLeave = () => {
    setHoveredCategory(null);
  };

  function isCategoryActive(categoryName: string) {
    const pathSegments = location.pathname.split('/');
    return pathSegments.includes(categoryName);
  }

  const handleSearch = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleClearSearch = () => {
    navigate('/');
  };

  return (
    <div>
      {/* Top Bar */}
      <div style={{
        background: '#1a1a1a',
        color: 'white',
        padding: '8px 0',
        fontSize: '13px'
      }}>
        <Container size="xl">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Text style={{ fontSize: '13px' }}>
              Free shipping on orders over $99 | Call us: +1 (555) 123-4567
            </Text>
            <Group gap="lg">
              <Text style={{ fontSize: '13px' }}>Follow us:</Text>
              <Group gap="xs">
                <Text style={{ fontSize: '13px', cursor: 'pointer' }}>Facebook</Text>
                <Text style={{ fontSize: '13px', cursor: 'pointer' }}>Instagram</Text>
                <Text style={{ fontSize: '13px', cursor: 'pointer' }}>Twitter</Text>
              </Group>
            </Group>
          </div>
        </Container>
      </div>

      {/* Main Header */}
      <div style={{ 
        background: '#ffffff',
        borderBottom: '1px solid #e9ecef',
        boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <Container size="xl">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'auto 1fr auto',
            alignItems: 'center',
            gap: '2rem',
            padding: '15px 0'
          }}>
            {/* Logo/Brand */}
            <NavBar />
            
            {/* Search Bar - Hidden on mobile, shown on larger screens */}
            <div style={{ 
              position: 'relative', 
              gridColumn: 'span 1',
              display: 'none'
            }} className="lg:block">
              <SearchBar
                onSearch={handleSearch}
                onClear={handleClearSearch}
                placeholder="Search for products, brands, or categories..."
                size="md"
                className="w-full min-w-[400px] max-w-[600px]"
              />
            </div>

            {/* Right side actions */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1.5rem',
              justifySelf: 'end'
            }}>
              {/* Mobile menu button - only visible on mobile */}
              <div className="lg:hidden">
                <Burger
                  opened={mobileMenuOpened}
                  onClick={openMobileMenu}
                  size="sm"
                  color="#1a1a1a"
                  aria-label="Open navigation menu"
                />
              </div>

              {/* Desktop navigation items */}
              <div className="hidden lg:flex items-center gap-x-6">
                {/* User Account */}
                {isAuthenticated && user ? (
                  <Menu shadow="lg" width={220}>
                    <Menu.Target>
                      <Group gap="xs" className="cursor-pointer hover:opacity-80 transition-opacity">
                        <Avatar
                          src={user.image}
                          alt={user.username}
                          size={36}
                          radius="xl"
                        />
                        <div>
                          <Text size="sm" fw={600} style={{ color: '#1a1a1a' }}>
                            {user.firstName} {user.lastName}
                          </Text>
                          <Text size="xs" c="dimmed">
                            {user.username}
                          </Text>
                        </div>
                      </Group>
                    </Menu.Target>

                    <Menu.Dropdown>
                      <Menu.Item
                        leftSection={<IconUser size={16} />}
                        onClick={() => navigate('/profile')}
                      >
                        My Profile
                      </Menu.Item>
                      <Menu.Item
                        leftSection={<IconLogout size={16} />}
                        onClick={logout}
                        color="red"
                      >
                        Sign Out
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                ) : (
                  <Button
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '25px',
                      padding: '10px 25px',
                      fontWeight: 600
                    }}
                    size="sm"
                    leftSection={<IconLogin size={16} />}
                    onClick={() => navigate('/login')}
                  >
                    Sign In
                  </Button>
                )}

                {/* Search Icon for smaller screens */}
                <ActionIcon
                  variant="subtle"
                  color="dark"
                  size="lg"
                  className="hidden md:flex lg:hidden"
                  aria-label="Search"
                >
                  <IconSearch size={20} />
                </ActionIcon>

                {/* Wishlist with counter */}
                <Link to="/wishlist" className="relative">
                  <Indicator
                    color="#ffd700"
                    size={18}
                    label={wishlistItemCount}
                    disabled={wishlistItemCount === 0}
                    offset={8}
                    style={{
                      '& .mantine-Indicator-indicator': {
                        backgroundColor: '#ffd700',
                        color: '#1a1a1a',
                        fontWeight: 600,
                        fontSize: '11px'
                      }
                    }}
                  >
                    <ActionIcon
                      variant="subtle"
                      color="dark"
                      size="lg"
                      aria-label="Wishlist"
                      style={{
                        borderRadius: '50%',
                        transition: 'all 0.3s ease'
                      }}
                      className="hover:bg-red-50 hover:scale-110"
                    >
                      <IconHeart size={22} stroke={1.5} />
                    </ActionIcon>
                  </Indicator>
                </Link>

                {/* Cart with counter */}
                <Link to="/cart" className="relative">
                  <Indicator
                    color="#ffd700"
                    size={18}
                    label={cartItemCount}
                    disabled={cartItemCount === 0}
                    offset={8}
                    style={{
                      '& .mantine-Indicator-indicator': {
                        backgroundColor: '#ffd700',
                        color: '#1a1a1a',
                        fontWeight: 600,
                        fontSize: '11px'
                      }
                    }}
                  >
                    <ActionIcon
                      variant="subtle"
                      color="dark"
                      size="lg"
                      aria-label="Shopping cart"
                      style={{
                        borderRadius: '50%',
                        transition: 'all 0.3s ease'
                      }}
                      className="hover:bg-blue-50 hover:scale-110"
                    >
                      <IconShoppingCart size={22} stroke={1.5} />
                    </ActionIcon>
                  </Indicator>
                </Link>
              </div>

              {/* Mobile - only show cart and wishlist icons */}
              <div className="flex lg:hidden items-center gap-x-3">
                <Link to="/wishlist" className="relative">
                  <Indicator
                    color="#ffd700"
                    size={16}
                    label={wishlistItemCount}
                    disabled={wishlistItemCount === 0}
                    offset={6}
                  >
                    <ActionIcon
                      variant="transparent"
                      size="md"
                      aria-label="Wishlist"
                    >
                      <IconHeart size={20} stroke={1.2} color="#1a1a1a" />
                    </ActionIcon>
                  </Indicator>
                </Link>

                <Link to="/cart" className="relative">
                  <Indicator
                    color="#ffd700"
                    size={16}
                    label={cartItemCount}
                    disabled={cartItemCount === 0}
                    offset={6}
                  >
                    <ActionIcon
                      variant="transparent"
                      size="md"
                      aria-label="Shopping cart"
                    >
                      <IconShoppingCart size={20} stroke={1.2} color="#1a1a1a" />
                    </ActionIcon>
                  </Indicator>
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Search Bar - shown below header on mobile */}
          <div className="lg:hidden pb-3">
            <SearchBar
              onSearch={handleSearch}
              onClear={handleClearSearch}
              placeholder="Search products..."
              size="md"
              className="w-full"
            />
          </div>

          {/* Desktop Category Navigation */}
          <div className="hidden lg:block" style={{ borderTop: '1px solid #f0f0f0', paddingTop: '15px', paddingBottom: '15px' }}>
            <ul onMouseLeave={handleMouseLeave} style={{ 
              display: 'flex', 
              listStyle: 'none', 
              margin: 0, 
              padding: 0,
              gap: '40px',
              alignItems: 'center'
            }}>
              {categoriesData &&
                categoriesData.map(({ name, slug }, index) => (
                  <li key={name}>
                    <Link
                      to={`/category/${slug}`}
                      onMouseEnter={handleMouseEnter}
                      data-category={name}
                      style={{
                        textDecoration: 'none',
                        color: isCategoryActive(slug) ? '#ffd700' : '#1a1a1a',
                        fontSize: '15px',
                        fontWeight: isCategoryActive(slug) ? 700 : 500,
                        textTransform: 'capitalize',
                        transition: 'all 0.3s ease',
                        position: 'relative'
                      }}
                      className="hover:text-yellow-500"
                    >
                      {name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </Container>
      </div>

      {/* Mobile Navigation Drawer */}
      <Drawer
        opened={mobileMenuOpened}
        onClose={closeMobileMenu}
        title="Menu"
        padding="lg"
        size="sm"
        position="right"
        styles={{
          title: { fontSize: '20px', fontWeight: 700 }
        }}
      >
        <Stack gap="lg">
          {/* User Account Section */}
          {isAuthenticated && user ? (
            <Group gap="sm" style={{ 
              padding: '20px', 
              background: '#f8f9fa', 
              borderRadius: '12px',
              border: '1px solid #e9ecef'
            }}>
              <Avatar
                src={user.image}
                alt={user.username}
                size={45}
                radius="xl"
              />
              <div style={{ flex: 1 }}>
                <Text size="sm" fw={600}>
                  {user.firstName} {user.lastName}
                </Text>
                <Text size="xs" c="dimmed">
                  {user.username}
                </Text>
                <Button
                  variant="subtle"
                  color="red"
                  size="xs"
                  leftSection={<IconLogout size={14} />}
                  onClick={logout}
                  style={{ marginTop: '10px' }}
                >
                  Sign Out
                </Button>
              </div>
            </Group>
          ) : (
            <Group
              gap="sm"
              style={{ 
                padding: '20px', 
                background: '#f8f9fa', 
                borderRadius: '12px',
                cursor: 'pointer',
                border: '1px solid #e9ecef'
              }}
              onClick={() => {
                navigate('/login');
                closeMobileMenu();
              }}
              className="hover:bg-gray-100 transition-colors"
            >
              <IconLogin size={28} color="#1a1a1a" />
              <div>
                <Text size="sm" fw={600}>
                  Account
                </Text>
                <Text size="xs" c="dimmed">
                  Sign In to your account
                </Text>
              </div>
            </Group>
          )}

          {/* Categories */}
          <div>
            <Text size="sm" fw={700} mb="sm" c="dimmed" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
              Categories
            </Text>
            <Stack gap="xs">
              {categoriesData?.map(({ name, slug }) => (
                <Button
                  key={slug}
                  variant="subtle"
                  color="dark"
                  justify="flex-start"
                  fullWidth
                  onClick={() => {
                    navigate(`/category/${slug}`);
                    closeMobileMenu();
                  }}
                  style={{
                    borderRadius: '8px',
                    padding: '12px 16px',
                    fontWeight: isCategoryActive(slug) ? 700 : 500
                  }}
                >
                  <Text size="sm" style={{ textTransform: 'capitalize' }}>
                    {name}
                  </Text>
                </Button>
              ))}
            </Stack>
          </div>

          {/* Quick Actions */}
          <div>
            <Text size="sm" fw={700} mb="sm" c="dimmed" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
              Quick Actions
            </Text>
            <Stack gap="xs">
              <Button
                variant="subtle"
                color="red"
                justify="flex-start"
                fullWidth
                leftSection={<IconHeart size={18} />}
                onClick={() => {
                  navigate('/wishlist');
                  closeMobileMenu();
                }}
                style={{ borderRadius: '8px', padding: '12px 16px' }}
              >
                <Group justify="space-between" style={{ width: '100%' }}>
                  <Text size="sm">My Wishlist</Text>
                  {wishlistItemCount > 0 && (
                    <Badge 
                      style={{ backgroundColor: '#ffd700', color: '#1a1a1a' }} 
                      size="sm"
                    >
                      {wishlistItemCount}
                    </Badge>
                  )}
                </Group>
              </Button>

              <Button
                variant="subtle"
                color="blue"
                justify="flex-start"
                fullWidth
                leftSection={<IconShoppingCart size={18} />}
                onClick={() => {
                  navigate('/cart');
                  closeMobileMenu();
                }}
                style={{ borderRadius: '8px', padding: '12px 16px' }}
              >
                <Group justify="space-between" style={{ width: '100%' }}>
                  <Text size="sm">Shopping Cart</Text>
                  {cartItemCount > 0 && (
                    <Badge 
                      style={{ backgroundColor: '#ffd700', color: '#1a1a1a' }} 
                      size="sm"
                    >
                      {cartItemCount}
                    </Badge>
                  )}
                </Group>
              </Button>
            </Stack>
          </div>
        </Stack>
      </Drawer>
    </div>
  );
};

export default Header;