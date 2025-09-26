// DummyJSON API Response Types
export interface DummyProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Review[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: DummyProduct[];
  total: number;
  skip: number;
  limit: number;
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface CategoryResponse {
  slug: string;
  name: string;
  url: string;
}

// API Query Parameters
export interface ProductsParams {
  limit?: number;
  skip?: number;
  select?: string;
  sortBy?: 'title' | 'price' | 'rating';
  order?: 'asc' | 'desc';
}

export interface SearchParams {
  q: string;
  limit?: number;
  skip?: number;
}

export interface CategoryParams {
  category: string;
  limit?: number;
  skip?: number;
}

// Application Types (Updated)
export type Category = {
  id: number;
  name: string;
  slug: string;
  subcategories: Subcategory[];
};

export type Subcategory = {
  id: number;
  name: string;
  slug: string;
};

export type Product = {
  id: number;
  name: string;
  price: number;
  discount: number;
  category: string;
  subcategory: string;
  images: string[];
  thumbnail: string;
  description: string;
  rating: number;
  stock: number;
  brand: string;
  reviews: Review[];
  variants: Variant[];
};

export type Variant = {
  id: number;
  color: string;
  images?: string[];
  sizes: Size[];
};

export type Size = {
  size: string;
  quantity: number;
};

// Cart State Types
export interface CartItem {
  product: DummyProduct;
  quantity: number;
  selectedVariant?: string;
}

export interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// Wishlist State Types
export interface WishlistState {
  items: DummyProduct[];
  itemCount: number;
}

// Filter State Types
export interface FilterState {
  category?: string;
  priceRange?: [number, number];
  rating?: number;
  brand?: string;
  sortBy?: 'price' | 'rating' | 'title';
  order?: 'asc' | 'desc';
}

// Search State Types
export interface SearchState {
  query: string;
  results: DummyProduct[];
  total: number;
  isLoading: boolean;
  filters: FilterState;
}

// UI State Types
export interface LoadingState {
  isLoading: boolean;
  error?: string;
}

export interface PaginationState {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
}

// Form Types
export interface ProductFiltersForm {
  category: string;
  minPrice: number;
  maxPrice: number;
  rating: number;
  brand: string;
}

// API Error Types
export interface ApiError {
  message: string;
  status?: number;
  data?: any;
}

// Local Storage Keys
export const STORAGE_KEYS = {
  CART: 'ecommerce_cart',
  WISHLIST: 'ecommerce_wishlist',
  SEARCH_HISTORY: 'ecommerce_search_history',
  USER_PREFERENCES: 'ecommerce_user_preferences'
} as const;

// Sort Options
export const SORT_OPTIONS = {
  PRICE_LOW_TO_HIGH: { sortBy: 'price' as const, order: 'asc' as const, label: 'Price: Low to High' },
  PRICE_HIGH_TO_LOW: { sortBy: 'price' as const, order: 'desc' as const, label: 'Price: High to Low' },
  RATING_HIGH_TO_LOW: { sortBy: 'rating' as const, order: 'desc' as const, label: 'Highest Rated' },
  RATING_LOW_TO_HIGH: { sortBy: 'rating' as const, order: 'asc' as const, label: 'Lowest Rated' },
  NAME_A_TO_Z: { sortBy: 'title' as const, order: 'asc' as const, label: 'Name: A to Z' },
  NAME_Z_TO_A: { sortBy: 'title' as const, order: 'desc' as const, label: 'Name: Z to A' }
} as const;

// Default Values
export const DEFAULT_PAGINATION = {
  limit: 30,
  skip: 0
} as const;

export const DEFAULT_FILTER_STATE: FilterState = {
  category: undefined,
  priceRange: undefined,
  rating: undefined,
  brand: undefined,
  sortBy: 'title',
  order: 'asc'
};

export const DEFAULT_CART_STATE: CartState = {
  items: [],
  total: 0,
  itemCount: 0
};

export const DEFAULT_WISHLIST_STATE: WishlistState = {
  items: [],
  itemCount: 0
};

// Auth State Types
export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
  expiresInMins?: number;
}

export interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface RefreshTokenRequest {
  refreshToken?: string;
  expiresInMins?: number;
}

// Default auth state
export const DEFAULT_AUTH_STATE: AuthState = {
  user: null,
  tokens: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};
