import React, { useState } from 'react';
import {
  Group,
  Stack,
  Text,
  Button,
  Collapse,
  ActionIcon,
  Breadcrumbs,
  Anchor,
  Menu,
  UnstyledButton,
  Divider,
  Box,
  Paper
} from '@mantine/core';
import {
  IconChevronDown,
  IconChevronRight,
  IconHome,
  IconCategory,
  IconSearch,
  IconMenu2,
  IconX
} from '@tabler/icons-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useGetCategoriesQuery } from '../store/categories/categories.api';
import SearchBar from './SearchBar';

interface NavigationProps {
  variant?: 'desktop' | 'mobile';
  onItemClick?: () => void;
  showSearch?: boolean;
  showBreadcrumbs?: boolean;
  className?: string;
}

interface CategoryMenuProps {
  categories: any[];
  onCategoryClick: (categorySlug: string) => void;
  isMobile?: boolean;
}

const CategoryMenu: React.FC<CategoryMenuProps> = ({
  categories,
  onCategoryClick,
  isMobile = false
}) => {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  const toggleCategory = (categorySlug: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categorySlug)) {
      newExpanded.delete(categorySlug);
    } else {
      newExpanded.add(categorySlug);
    }
    setExpandedCategories(newExpanded);
  };

  const formatCategoryName = (name: string) => {
    return name.charAt(0).toUpperCase() + name.slice(1).replace('-', ' ');
  };

  if (isMobile) {
    return (
      <Stack gap="xs">
        {categories.map((category) => (
          <div key={category.slug}>
            <Group justify="space-between">
              <Button
                variant="subtle"
                color="gray"
                justify="flex-start"
                fullWidth
                onClick={() => onCategoryClick(category.slug)}
                className="flex-1"
              >
                <Text size="sm" className="capitalize">
                  {formatCategoryName(category.name)}
                </Text>
              </Button>
              {category.subcategories && category.subcategories.length > 0 && (
                <ActionIcon
                  variant="subtle"
                  size="sm"
                  onClick={() => toggleCategory(category.slug)}
                >
                  {expandedCategories.has(category.slug) ? (
                    <IconChevronDown size={14} />
                  ) : (
                    <IconChevronRight size={14} />
                  )}
                </ActionIcon>
              )}
            </Group>
            
            {category.subcategories && category.subcategories.length > 0 && (
              <Collapse in={expandedCategories.has(category.slug)}>
                <Stack gap="xs" className="ml-4 mt-2">
                  {category.subcategories.map((subcategory: any) => (
                    <Button
                      key={subcategory.slug}
                      variant="subtle"
                      color="gray"
                      size="sm"
                      justify="flex-start"
                      onClick={() => onCategoryClick(subcategory.slug)}
                    >
                      <Text size="xs" className="capitalize">
                        {formatCategoryName(subcategory.name)}
                      </Text>
                    </Button>
                  ))}
                </Stack>
              </Collapse>
            )}
          </div>
        ))}
      </Stack>
    );
  }

  // Desktop dropdown menu
  return (
    <Group gap="md">
      {categories.slice(0, 8).map((category) => (
        <Menu
          key={category.slug}
          trigger="hover"
          openDelay={100}
          closeDelay={400}
          position="bottom-start"
          withArrow
        >
          <Menu.Target>
            <UnstyledButton
              onClick={() => onCategoryClick(category.slug)}
              className="px-3 py-2 text-sm hover:text-blue-600 transition-colors capitalize"
            >
              <Group gap="xs">
                <Text size="sm">{formatCategoryName(category.name)}</Text>
                {category.subcategories && category.subcategories.length > 0 && (
                  <IconChevronDown size={12} />
                )}
              </Group>
            </UnstyledButton>
          </Menu.Target>

          {category.subcategories && category.subcategories.length > 0 && (
            <Menu.Dropdown>
              {category.subcategories.map((subcategory: any) => (
                <Menu.Item
                  key={subcategory.slug}
                  onClick={() => onCategoryClick(subcategory.slug)}
                >
                  <Text size="sm" className="capitalize">
                    {formatCategoryName(subcategory.name)}
                  </Text>
                </Menu.Item>
              ))}
            </Menu.Dropdown>
          )}
        </Menu>
      ))}
      
      {categories.length > 8 && (
        <Menu position="bottom-end" withArrow>
          <Menu.Target>
            <Button variant="subtle" size="sm" rightSection={<IconChevronDown size={14} />}>
              More
            </Button>
          </Menu.Target>
          <Menu.Dropdown>
            {categories.slice(8).map((category) => (
              <Menu.Item
                key={category.slug}
                onClick={() => onCategoryClick(category.slug)}
              >
                <Text size="sm" className="capitalize">
                  {formatCategoryName(category.name)}
                </Text>
              </Menu.Item>
            ))}
          </Menu.Dropdown>
        </Menu>
      )}
    </Group>
  );
};

const BreadcrumbNavigation: React.FC<{ className?: string }> = ({ className }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const generateBreadcrumbs = () => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const breadcrumbs = [{ title: 'Home', href: '/' }];

    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      
      // Format segment name
      let title = segment.charAt(0).toUpperCase() + segment.slice(1).replace('-', ' ');
      
      // Special handling for known routes
      if (segment === 'category' && pathSegments[index + 1]) {
        title = 'Categories';
      } else if (pathSegments[index - 1] === 'category') {
        title = segment.charAt(0).toUpperCase() + segment.slice(1).replace('-', ' ');
      } else if (segment === 'search') {
        title = 'Search Results';
      } else if (segment === 'product' && pathSegments[index + 1]) {
        title = 'Product';
      }

      breadcrumbs.push({
        title,
        href: currentPath
      });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  if (breadcrumbs.length <= 1) {
    return null;
  }

  return (
    <Breadcrumbs separator=">" className={className}>
      {breadcrumbs.map((item, index) => (
        <Anchor
          key={index}
          onClick={(e) => {
            e.preventDefault();
            navigate(item.href);
          }}
          className="text-sm hover:text-blue-600 transition-colors"
          c={index === breadcrumbs.length - 1 ? 'dimmed' : undefined}
        >
          {index === 0 && <IconHome size={14} className="mr-1" />}
          {item.title}
        </Anchor>
      ))}
    </Breadcrumbs>
  );
};

const Navigation: React.FC<NavigationProps> = ({
  variant = 'desktop',
  onItemClick,
  showSearch = false,
  showBreadcrumbs = false,
  className
}) => {
  const navigate = useNavigate();
  const { data: categories = [], isLoading } = useGetCategoriesQuery();

  const handleCategoryClick = (categorySlug: string) => {
    navigate(`/category/${categorySlug}`);
    onItemClick?.();
  };

  const handleSearch = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
    onItemClick?.();
  };

  const handleClearSearch = () => {
    navigate('/');
    onItemClick?.();
  };

  if (isLoading) {
    return (
      <div className={className}>
        <Text size="sm" c="dimmed">Loading navigation...</Text>
      </div>
    );
  }

  if (variant === 'mobile') {
    return (
      <Stack gap="md" className={className}>
        {/* Search Bar for Mobile */}
        {showSearch && (
          <div>
            <Text size="sm" fw={600} mb="xs" c="dimmed">
              Search
            </Text>
            <SearchBar
              onSearch={handleSearch}
              onClear={handleClearSearch}
              placeholder="Search products..."
              size="sm"
            />
          </div>
        )}

        {/* Quick Links */}
        <div>
          <Text size="sm" fw={600} mb="xs" c="dimmed">
            Quick Links
          </Text>
          <Stack gap="xs">
            <Button
              variant="subtle"
              color="gray"
              justify="flex-start"
              fullWidth
              leftSection={<IconHome size={16} />}
              onClick={() => {
                navigate('/');
                onItemClick?.();
              }}
            >
              Home
            </Button>
            <Button
              variant="subtle"
              color="gray"
              justify="flex-start"
              fullWidth
              leftSection={<IconCategory size={16} />}
              onClick={() => {
                navigate('/categories');
                onItemClick?.();
              }}
            >
              All Categories
            </Button>
          </Stack>
        </div>

        <Divider />

        {/* Categories */}
        <div>
          <Text size="sm" fw={600} mb="xs" c="dimmed">
            Categories
          </Text>
          <CategoryMenu
            categories={categories}
            onCategoryClick={handleCategoryClick}
            isMobile={true}
          />
        </div>
      </Stack>
    );
  }

  // Desktop Navigation
  return (
    <div className={className}>
      {/* Breadcrumbs */}
      {showBreadcrumbs && (
        <BreadcrumbNavigation className="mb-4" />
      )}

      {/* Main Navigation */}
      <Paper shadow="sm" p="md" radius="md" withBorder>
        <Group justify="space-between" align="center">
          {/* Category Navigation */}
          <CategoryMenu
            categories={categories}
            onCategoryClick={handleCategoryClick}
            isMobile={false}
          />

          {/* Search Bar */}
          {showSearch && (
            <div style={{ width: '300px' }}>
              <SearchBar
                onSearch={handleSearch}
                onClear={handleClearSearch}
                placeholder="Search products..."
                size="sm"
              />
            </div>
          )}
        </Group>
      </Paper>
    </div>
  );
};

// Standalone Breadcrumb component for use in other components
export const Breadcrumb: React.FC<{ className?: string }> = ({ className }) => {
  return <BreadcrumbNavigation className={className} />;
};

// Standalone Category Menu component
export const CategoryNavigation: React.FC<{
  variant?: 'horizontal' | 'vertical';
  className?: string;
  onCategoryClick?: (categorySlug: string) => void;
}> = ({ variant = 'horizontal', className, onCategoryClick }) => {
  const navigate = useNavigate();
  const { data: categories = [] } = useGetCategoriesQuery();

  const handleCategoryClick = (categorySlug: string) => {
    navigate(`/category/${categorySlug}`);
    onCategoryClick?.(categorySlug);
  };

  if (variant === 'vertical') {
    return (
      <div className={className}>
        <CategoryMenu
          categories={categories}
          onCategoryClick={handleCategoryClick}
          isMobile={true}
        />
      </div>
    );
  }

  return (
    <div className={className}>
      <CategoryMenu
        categories={categories}
        onCategoryClick={handleCategoryClick}
        isMobile={false}
      />
    </div>
  );
};

export default Navigation;