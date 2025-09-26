import { DummyProduct, Product, CategoryResponse, Category } from '../types';

/**
 * Transform DummyJSON product to application Product format
 */
export const transformDummyProduct = (dummyProduct: DummyProduct): Product => ({
  id: dummyProduct.id,
  name: dummyProduct.title,
  price: dummyProduct.price,
  discount: dummyProduct.discountPercentage,
  category: dummyProduct.category,
  subcategory: dummyProduct.category, // DummyJSON doesn't have subcategories, using category
  images: dummyProduct.images,
  thumbnail: dummyProduct.thumbnail,
  description: dummyProduct.description,
  rating: dummyProduct.rating,
  stock: dummyProduct.stock,
  brand: dummyProduct.brand,
  reviews: dummyProduct.reviews,
  // Create default variant since DummyJSON doesn't have variants
  variants: [{
    id: 1,
    color: 'default',
    images: dummyProduct.images,
    sizes: [{ 
      size: 'default', 
      quantity: dummyProduct.stock 
    }]
  }]
});

/**
 * Transform array of DummyJSON products to application Product format
 */
export const transformDummyProducts = (dummyProducts: DummyProduct[]): Product[] => {
  return dummyProducts.map(transformDummyProduct);
};

/**
 * Transform DummyJSON category response to application Category format
 */
export const transformDummyCategory = (categoryResponse: CategoryResponse, id: number): Category => ({
  id,
  name: categoryResponse.name,
  slug: categoryResponse.slug,
  subcategories: [] // DummyJSON doesn't provide subcategories, will be empty
});

/**
 * Transform array of DummyJSON categories to application Category format
 */
export const transformDummyCategories = (categoryResponses: CategoryResponse[]): Category[] => {
  return categoryResponses.map((category, index) => 
    transformDummyCategory(category, index + 1)
  );
};

/**
 * Calculate cart total from cart items
 */
export const calculateCartTotal = (items: Array<{ product: DummyProduct; quantity: number }>): number => {
  return items.reduce((total, item) => {
    const discountedPrice = item.product.price * (1 - item.product.discountPercentage / 100);
    return total + (discountedPrice * item.quantity);
  }, 0);
};

/**
 * Calculate cart item count
 */
export const calculateCartItemCount = (items: Array<{ quantity: number }>): number => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

/**
 * Format price with currency symbol
 */
export const formatPrice = (price: number, currency: string = '$'): string => {
  return `${currency}${price.toFixed(2)}`;
};

/**
 * Calculate discounted price
 */
export const calculateDiscountedPrice = (price: number, discountPercentage: number): number => {
  return price * (1 - discountPercentage / 100);
};

/**
 * Format discount percentage
 */
export const formatDiscountPercentage = (discountPercentage: number): string => {
  return `${Math.round(discountPercentage)}% OFF`;
};

/**
 * Generate product URL slug from title
 */
export const generateProductSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

/**
 * Check if product is in stock
 */
export const isProductInStock = (product: DummyProduct): boolean => {
  return product.stock > 0 && product.availabilityStatus === 'In Stock';
};

/**
 * Get stock status message
 */
export const getStockStatusMessage = (product: DummyProduct): string => {
  if (product.stock === 0) {
    return 'Out of Stock';
  }
  if (product.stock < 10) {
    return `Only ${product.stock} left in stock`;
  }
  return 'In Stock';
};

/**
 * Filter products by search query
 */
export const filterProductsByQuery = (products: DummyProduct[], query: string): DummyProduct[] => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.title.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.brand.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery) ||
    product.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};

/**
 * Sort products by specified criteria
 */
export const sortProducts = (
  products: DummyProduct[], 
  sortBy: 'price' | 'rating' | 'title', 
  order: 'asc' | 'desc' = 'asc'
): DummyProduct[] => {
  const sorted = [...products].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'price':
        comparison = a.price - b.price;
        break;
      case 'rating':
        comparison = a.rating - b.rating;
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      default:
        return 0;
    }
    
    return order === 'desc' ? -comparison : comparison;
  });
  
  return sorted;
};