import React, { useState, useEffect } from 'react';
import {
  Paper,
  Stack,
  Title,
  Select,
  RangeSlider,
  Rating,
  Checkbox,
  Button,
  Group,
  Text,
  Divider,
  Collapse,
  ActionIcon,
  ScrollArea,
  Badge,
  Loader
} from '@mantine/core';
import { IconChevronDown, IconChevronUp, IconX, IconFilter } from '@tabler/icons-react';
import { useGetCategoryListQuery } from '../store/categories/categories.api';
import { FilterState, DEFAULT_FILTER_STATE } from '../types';

interface ProductFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onReset?: () => void;
  availableBrands?: string[];
  priceRange?: [number, number];
  className?: string;
  compact?: boolean;
}

interface FilterSection {
  key: string;
  title: string;
  isOpen: boolean;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFiltersChange,
  onReset,
  availableBrands = [],
  priceRange = [0, 1000],
  className,
  compact = false
}) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    category: true,
    brand: true,
    price: true,
    rating: true,
  });

  const { data: categories, isLoading: categoriesLoading } = useGetCategoryListQuery();

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilter = (key: keyof FilterState) => {
    onFiltersChange({
      ...filters,
      [key]: DEFAULT_FILTER_STATE[key]
    });
  };

  const getActiveFiltersCount = () => {
    return Object.entries(filters).filter(([key, value]) => {
      if (key === 'limit' || key === 'skip') return false;
      if (Array.isArray(value)) return value.length > 0;
      return value !== null && value !== undefined && value !== '';
    }).length;
  };

  const FilterSection: React.FC<{ 
    title: string; 
    sectionKey: string; 
    children: React.ReactNode;
    hasActiveFilter?: boolean;
  }> = ({ title, sectionKey, children, hasActiveFilter }) => (
    <div>
      <Group
        justify="space-between"
        onClick={() => toggleSection(sectionKey)}
        style={{
          cursor: 'pointer',
          padding: '12px 0',
          borderBottom: '1px solid #e9ecef'
        }}
      >
        <Group gap="xs">
          <Text 
            fw={600} 
            size="md"
            style={{ 
              color: '#1a1a1a',
              fontSize: '16px'
            }}
          >
            {title}
          </Text>
          {hasActiveFilter && (
            <Badge
              size="xs"
              style={{
                background: '#667eea',
                color: 'white',
                borderRadius: '10px'
              }}
            >
              ●
            </Badge>
          )}
        </Group>
        <ActionIcon
          variant="transparent"
          size="sm"
          style={{ color: '#666' }}
        >
          {openSections[sectionKey] ? 
            <IconChevronUp size={16} /> : 
            <IconChevronDown size={16} />
          }
        </ActionIcon>
      </Group>
      <Collapse in={openSections[sectionKey]}>
        <div style={{ padding: '16px 0' }}>
          {children}
        </div>
      </Collapse>
    </div>
  );

  return (
    <div className={className}>
      {!compact && (
        <Group justify="space-between" mb="lg">
          <Group gap="xs">
            <IconFilter size={20} style={{ color: '#667eea' }} />
            <Text fw={700} size="lg" style={{ color: '#1a1a1a' }}>
              Filters
            </Text>
            {getActiveFiltersCount() > 0 && (
              <Badge
                size="md"
                style={{
                  background: '#ffd700',
                  color: '#1a1a1a',
                  fontWeight: 600
                }}
              >
                {getActiveFiltersCount()}
              </Badge>
            )}
          </Group>
          
          {onReset && getActiveFiltersCount() > 0 && (
            <Button
              variant="subtle"
              size="xs"
              onClick={onReset}
              leftSection={<IconX size={14} />}
              style={{ color: '#ff4757' }}
            >
              Clear All
            </Button>
          )}
        </Group>
      )}

      <Stack gap="xs">
        {/* Category Filter */}
        <FilterSection 
          title="Category" 
          sectionKey="category"
          hasActiveFilter={!!filters.category}
        >
          {categoriesLoading ? (
            <Group justify="center">
              <Loader size="sm" />
            </Group>
          ) : (
            <Select
              placeholder="Select category"
              value={filters.category || ''}
              onChange={(value) => handleFilterChange('category', value)}
              data={categories?.map(cat => ({
                value: cat.slug,
                label: cat.name.charAt(0).toUpperCase() + cat.name.slice(1)
              })) || []}
              clearable
              searchable
              styles={{
                input: {
                  borderColor: '#e9ecef',
                  '&:focus': {
                    borderColor: '#667eea'
                  }
                }
              }}
            />
          )}
        </FilterSection>

        {/* Brand Filter */}
        {availableBrands.length > 0 && (
          <FilterSection 
            title="Brand" 
            sectionKey="brand"
            hasActiveFilter={!!filters.brand}
          >
            <ScrollArea h={150}>
              <Stack gap="xs">
                {availableBrands.map((brand) => (
                  <Checkbox
                    key={brand}
                    label={brand}
                    checked={filters.brand === brand}
                    onChange={(event) => 
                      handleFilterChange('brand', event.currentTarget.checked ? brand : '')
                    }
                    styles={{
                      input: {
                        '&:checked': {
                          backgroundColor: '#667eea',
                          borderColor: '#667eea'
                        }
                      },
                      label: {
                        color: '#444',
                        fontSize: '14px'
                      }
                    }}
                  />
                ))}
              </Stack>
            </ScrollArea>
          </FilterSection>
        )}

        {/* Price Range Filter */}
        <FilterSection 
          title="Price Range" 
          sectionKey="price"
          hasActiveFilter={filters.minPrice !== undefined || filters.maxPrice !== undefined}
        >
          <Stack gap="md">
            <Group justify="space-between">
              <Text size="sm" style={{ color: '#666' }}>
                ${filters.minPrice || priceRange[0]} - ${filters.maxPrice || priceRange[1]}
              </Text>
              {(filters.minPrice !== undefined || filters.maxPrice !== undefined) && (
                <ActionIcon
                  variant="subtle"
                  size="xs"
                  onClick={() => {
                    clearFilter('minPrice');
                    clearFilter('maxPrice');
                  }}
                  style={{ color: '#ff4757' }}
                >
                  <IconX size={12} />
                </ActionIcon>
              )}
            </Group>
            
            <RangeSlider
              value={[filters.minPrice || priceRange[0], filters.maxPrice || priceRange[1]]}
              onChange={([min, max]) => {
                handleFilterChange('minPrice', min);
                handleFilterChange('maxPrice', max);
              }}
              min={priceRange[0]}
              max={priceRange[1]}
              step={10}
              color="#667eea"
              styles={{
                track: {
                  backgroundColor: '#e9ecef'
                },
                bar: {
                  backgroundColor: '#667eea'
                },
                thumb: {
                  backgroundColor: '#667eea',
                  borderColor: '#667eea'
                }
              }}
            />
          </Stack>
        </FilterSection>

        {/* Rating Filter */}
        <FilterSection 
          title="Customer Rating" 
          sectionKey="rating"
          hasActiveFilter={!!filters.rating}
        >
          <Stack gap="xs">
            {[5, 4, 3, 2, 1].map((rating) => (
              <Group
                key={rating}
                gap="xs"
                onClick={() => handleFilterChange('rating', rating)}
                style={{
                  cursor: 'pointer',
                  padding: '8px',
                  borderRadius: '6px',
                  backgroundColor: filters.rating === rating ? '#f0f4ff' : 'transparent',
                  border: filters.rating === rating ? '1px solid #667eea' : '1px solid transparent',
                  transition: 'all 0.2s ease'
                }}
                className="hover:bg-gray-50"
              >
                <Rating
                  value={rating}
                  readOnly
                  size="sm"
                  color="#ffd700"
                />
                <Text size="sm" style={{ color: '#666' }}>
                  & Up
                </Text>
              </Group>
            ))}
            
            {filters.rating && (
              <Button
                variant="subtle"
                size="xs"
                onClick={() => clearFilter('rating')}
                leftSection={<IconX size={12} />}
                style={{ color: '#ff4757', alignSelf: 'flex-start' }}
              >
                Clear Rating
              </Button>
            )}
          </Stack>
        </FilterSection>

        {/* Availability Filter */}
        <FilterSection 
          title="Availability" 
          sectionKey="availability"
          hasActiveFilter={!!filters.inStock}
        >
          <Checkbox
            label="In Stock Only"
            checked={filters.inStock || false}
            onChange={(event) => 
              handleFilterChange('inStock', event.currentTarget.checked || undefined)
            }
            styles={{
              input: {
                '&:checked': {
                  backgroundColor: '#28a745',
                  borderColor: '#28a745'
                }
              },
              label: {
                color: '#444',
                fontSize: '14px',
                fontWeight: 500
              }
            }}
          />
        </FilterSection>
      </Stack>

      {/* Apply/Reset Buttons for Compact Mode */}
      {compact && (
        <Group mt="lg">
          <Button
            fullWidth
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none'
            }}
          >
            Apply Filters
          </Button>
          {onReset && getActiveFiltersCount() > 0 && (
            <Button
              variant="outline"
              fullWidth
              onClick={onReset}
              style={{
                borderColor: '#ff4757',
                color: '#ff4757'
              }}
            >
              Reset
            </Button>
          )}
        </Group>
      )}
    </div>
  );
};

export default ProductFilters;