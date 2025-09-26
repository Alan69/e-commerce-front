import React from 'react';
import { Paper, Text, Group, Stack, Divider } from '@mantine/core';
import { Link } from 'react-router-dom';
import { IconChevronRight } from '@tabler/icons-react';

interface DropdownItem {
  id: string | number;
  name: string;
  slug?: string;
  href?: string;
  description?: string;
  featured?: boolean;
}

interface DropdownMenuProps {
  items: DropdownItem[];
  title?: string;
  columns?: number;
  className?: string;
  onItemClick?: (item: DropdownItem) => void;
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({
  items,
  title = "Shop by Category",
  columns = 2,
  className,
  onItemClick
}) => {
  const handleItemClick = (item: DropdownItem) => {
    onItemClick?.(item);
  };

  if (!items || items.length === 0) {
    return null;
  }

  const featuredItems = items.filter(item => item.featured);
  const regularItems = items.filter(item => !item.featured);

  return (
    <Paper
      shadow="lg"
      p="xl"
      radius="lg"
      style={{
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        zIndex: 1000,
        background: 'white',
        border: '1px solid #e9ecef',
        minWidth: '600px',
        maxWidth: '800px',
        margin: '0 auto'
      }}
      className={className}
    >
      <Stack gap="lg">
        {/* Header */}
        <div>
          <Text 
            fw={700} 
            size="lg"
            style={{ 
              color: '#1a1a1a',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontSize: '14px'
            }}
          >
            {title}
          </Text>
          <Divider 
            style={{ 
              marginTop: '8px',
              borderColor: '#ffd700',
              borderWidth: '2px'
            }} 
          />
        </div>

        {/* Featured Items */}
        {featuredItems.length > 0 && (
          <div>
            <Text 
              size="sm" 
              fw={600} 
              mb="sm"
              style={{ 
                color: '#ffd700',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              Featured
            </Text>
            <div style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${Math.min(featuredItems.length, 3)}, 1fr)`,
              gap: '16px'
            }}>
              {featuredItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.href || `/category/${item.slug}`}
                  style={{ textDecoration: 'none' }}
                  onClick={() => handleItemClick(item)}
                >
                  <Paper
                    p="md"
                    radius="md"
                    style={{
                      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                      border: '1px solid #e9ecef',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer'
                    }}
                    className="hover:shadow-md hover:scale-105"
                  >
                    <Group gap="xs" justify="space-between">
                      <div>
                        <Text 
                          fw={600} 
                          size="sm"
                          style={{ color: '#1a1a1a' }}
                        >
                          {item.name}
                        </Text>
                        {item.description && (
                          <Text 
                            size="xs" 
                            style={{ color: '#666' }}
                          >
                            {item.description}
                          </Text>
                        )}
                      </div>
                      <IconChevronRight size={16} style={{ color: '#667eea' }} />
                    </Group>
                  </Paper>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Regular Items */}
        {regularItems.length > 0 && (
          <div>
            {featuredItems.length > 0 && (
              <Text 
                size="sm" 
                fw={600} 
                mb="sm"
                style={{ 
                  color: '#666',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
              >
                All Categories
              </Text>
            )}
            <div style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${columns}, 1fr)`,
              gap: '8px 24px'
            }}>
              {regularItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.href || `/category/${item.slug}`}
                  style={{ 
                    textDecoration: 'none',
                    display: 'block'
                  }}
                  onClick={() => handleItemClick(item)}
                >
                  <Group
                    gap="xs"
                    style={{
                      padding: '8px 12px',
                      borderRadius: '6px',
                      transition: 'all 0.2s ease',
                      cursor: 'pointer'
                    }}
                    className="hover:bg-gray-50"
                  >
                    <Text 
                      size="sm"
                      style={{ 
                        color: '#444',
                        fontWeight: 500,
                        textTransform: 'capitalize'
                      }}
                      className="hover:text-blue-600"
                    >
                      {item.name}
                    </Text>
                    <IconChevronRight 
                      size={14} 
                      style={{ 
                        color: '#ccc',
                        opacity: 0,
                        transition: 'opacity 0.2s ease'
                      }}
                      className="group-hover:opacity-100"
                    />
                  </Group>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <Divider />
        <Group justify="center">
          <Link
            to="/categories"
            style={{
              color: '#667eea',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: 600
            }}
            className="hover:underline"
          >
            View All Categories →
          </Link>
        </Group>
      </Stack>
    </Paper>
  );
};

export default DropdownMenu;