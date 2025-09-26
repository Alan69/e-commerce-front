import { DummyProduct, CartItem, FilterState } from '../types';

/**
 * Type guard to check if an object is a valid DummyProduct
 */
export const isDummyProduct = (obj: any): obj is DummyProduct => {
  return (
    obj &&
    typeof obj === 'object' &&
    typeof obj.id === 'number' &&
    typeof obj.title === 'string' &&
    typeof obj.description === 'string' &&
    typeof obj.category === 'string' &&
    typeof obj.price === 'number' &&
    typeof obj.discountPercentage === 'number' &&
    typeof obj.rating === 'number' &&
    typeof obj.stock === 'number' &&
    Array.isArray(obj.tags) &&
    typeof obj.brand === 'string' &&
    typeof obj.sku === 'string' &&
    typeof obj.weight === 'number' &&
    obj.dimensions &&
    typeof obj.dimensions.width === 'number' &&
    typeof obj.dimensions.height === 'number' &&
    typeof obj.dimensions.depth === 'number' &&
    typeof obj.warrantyInformation === 'string' &&
    typeof obj.shippingInformation === 'string' &&
    typeof obj.availabilityStatus === 'string' &&
    Array.isArray(obj.reviews) &&
    typeof obj.returnPolicy === 'string' &&
    typeof obj.minimumOrderQuantity === 'number' &&
    obj.meta &&
    typeof obj.meta.createdAt === 'string' &&
    typeof obj.meta.updatedAt === 'string' &&
    typeof obj.meta.barcode === 'string' &&
    typeof obj.meta.qrCode === 'string' &&
    typeof obj.thumbnail === 'string' &&
    Array.isArray(obj.images)
  );
};

/**
 * Type guard to check if an object is a valid CartItem
 */
export const isCartItem = (obj: any): obj is CartItem => {
  return (
    obj &&
    typeof obj === 'object' &&
    isDummyProduct(obj.product) &&
    typeof obj.quantity === 'number' &&
    obj.quantity > 0 &&
    (obj.selectedVariant === undefined || typeof obj.selectedVariant === 'string')
  );
};

/**
 * Validate cart items array
 */
export const validateCartItems = (items: any[]): CartItem[] => {
  return items.filter(isCartItem);
};

/**
 * Validate wishlist items array
 */
export const validateWishlistItems = (items: any[]): DummyProduct[] => {
  return items.filter(isDummyProduct);
};

/**
 * Validate filter state
 */
export const validateFilterState = (filters: any): FilterState => {
  const validatedFilters: FilterState = {};

  if (filters.category && typeof filters.category === 'string') {
    validatedFilters.category = filters.category;
  }

  if (filters.priceRange && Array.isArray(filters.priceRange) && filters.priceRange.length === 2) {
    const [min, max] = filters.priceRange;
    if (typeof min === 'number' && typeof max === 'number' && min >= 0 && max >= min) {
      validatedFilters.priceRange = [min, max];
    }
  }

  if (filters.rating && typeof filters.rating === 'number' && filters.rating >= 0 && filters.rating <= 5) {
    validatedFilters.rating = filters.rating;
  }

  if (filters.brand && typeof filters.brand === 'string') {
    validatedFilters.brand = filters.brand;
  }

  if (filters.sortBy && ['price', 'rating', 'title'].includes(filters.sortBy)) {
    validatedFilters.sortBy = filters.sortBy;
  }

  if (filters.order && ['asc', 'desc'].includes(filters.order)) {
    validatedFilters.order = filters.order;
  }

  return validatedFilters;
};

/**
 * Validate price range
 */
export const validatePriceRange = (min: number, max: number): [number, number] | null => {
  if (typeof min !== 'number' || typeof max !== 'number') {
    return null;
  }
  
  if (min < 0 || max < 0 || min > max) {
    return null;
  }
  
  return [min, max];
};

/**
 * Validate rating value
 */
export const validateRating = (rating: number): number | null => {
  if (typeof rating !== 'number' || rating < 0 || rating > 5) {
    return null;
  }
  return rating;
};

/**
 * Validate quantity for cart operations
 */
export const validateQuantity = (quantity: number): number => {
  if (typeof quantity !== 'number' || quantity < 1) {
    return 1;
  }
  return Math.floor(quantity);
};

/**
 * Validate product ID
 */
export const validateProductId = (id: any): number | null => {
  const numId = Number(id);
  if (isNaN(numId) || numId <= 0) {
    return null;
  }
  return numId;
};

/**
 * Validate search query
 */
export const validateSearchQuery = (query: any): string => {
  if (typeof query !== 'string') {
    return '';
  }
  return query.trim().slice(0, 100); // Limit search query length
};

/**
 * Validate pagination parameters
 */
export const validatePaginationParams = (limit?: any, skip?: any): { limit: number; skip: number } => {
  const validLimit = typeof limit === 'number' && limit > 0 && limit <= 100 ? limit : 30;
  const validSkip = typeof skip === 'number' && skip >= 0 ? skip : 0;
  
  return { limit: validLimit, skip: validSkip };
};