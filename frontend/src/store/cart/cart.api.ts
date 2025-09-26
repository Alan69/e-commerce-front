import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { 
  CartState, 
  CartItem, 
  DummyProduct, 
  DEFAULT_CART_STATE, 
  STORAGE_KEYS 
} from '../../types';

// Local storage utilities for cart persistence
const getCartFromStorage = (): CartState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.CART);
    return stored ? JSON.parse(stored) : DEFAULT_CART_STATE;
  } catch {
    return DEFAULT_CART_STATE;
  }
};

const saveCartToStorage = (cart: CartState): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  } catch (error) {
    console.error('Failed to save cart to localStorage:', error);
  }
};

// Cart total calculation utilities
const calculateCartTotals = (items: CartItem[]): { total: number; itemCount: number } => {
  const total = items.reduce((sum, item) => {
    const discountedPrice = item.product.price * (1 - item.product.discountPercentage / 100);
    return sum + (discountedPrice * item.quantity);
  }, 0);
  
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  
  return { total: Math.round(total * 100) / 100, itemCount };
};

const updateCartTotals = (cart: CartState): CartState => {
  const { total, itemCount } = calculateCartTotals(cart.items);
  return { ...cart, total, itemCount };
};

export const cartApi = createApi({
  reducerPath: 'cart/api',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Cart'],
  endpoints: build => ({
    getCart: build.query<CartState, void>({
      queryFn: () => {
        const cart = getCartFromStorage();
        return { data: updateCartTotals(cart) };
      },
      providesTags: ['Cart'],
    }),
    
    addToCart: build.mutation<CartState, { product: DummyProduct; quantity?: number; selectedVariant?: string }>({
      queryFn: ({ product, quantity = 1, selectedVariant }) => {
        const currentCart = getCartFromStorage();
        const existingItemIndex = currentCart.items.findIndex(
          item => item.product.id === product.id && item.selectedVariant === selectedVariant
        );

        let updatedItems: CartItem[];
        
        if (existingItemIndex >= 0) {
          // Update existing item quantity
          updatedItems = currentCart.items.map((item, index) =>
            index === existingItemIndex
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          // Add new item
          const newItem: CartItem = {
            product,
            quantity,
            selectedVariant
          };
          updatedItems = [...currentCart.items, newItem];
        }

        const updatedCart = updateCartTotals({ ...currentCart, items: updatedItems });
        saveCartToStorage(updatedCart);
        
        return { data: updatedCart };
      },
      invalidatesTags: ['Cart'],
    }),

    removeFromCart: build.mutation<CartState, { productId: number; selectedVariant?: string }>({
      queryFn: ({ productId, selectedVariant }) => {
        const currentCart = getCartFromStorage();
        const updatedItems = currentCart.items.filter(
          item => !(item.product.id === productId && item.selectedVariant === selectedVariant)
        );

        const updatedCart = updateCartTotals({ ...currentCart, items: updatedItems });
        saveCartToStorage(updatedCart);
        
        return { data: updatedCart };
      },
      invalidatesTags: ['Cart'],
    }),

    updateQuantity: build.mutation<CartState, { productId: number; quantity: number; selectedVariant?: string }>({
      queryFn: ({ productId, quantity, selectedVariant }) => {
        const currentCart = getCartFromStorage();
        
        if (quantity <= 0) {
          // Remove item if quantity is 0 or negative
          const updatedItems = currentCart.items.filter(
            item => !(item.product.id === productId && item.selectedVariant === selectedVariant)
          );
          const updatedCart = updateCartTotals({ ...currentCart, items: updatedItems });
          saveCartToStorage(updatedCart);
          return { data: updatedCart };
        }

        const updatedItems = currentCart.items.map(item =>
          item.product.id === productId && item.selectedVariant === selectedVariant
            ? { ...item, quantity }
            : item
        );

        const updatedCart = updateCartTotals({ ...currentCart, items: updatedItems });
        saveCartToStorage(updatedCart);
        
        return { data: updatedCart };
      },
      invalidatesTags: ['Cart'],
    }),

    clearCart: build.mutation<CartState, void>({
      queryFn: () => {
        const clearedCart = DEFAULT_CART_STATE;
        saveCartToStorage(clearedCart);
        return { data: clearedCart };
      },
      invalidatesTags: ['Cart'],
    }),

    // Cart hydration for app initialization
    hydrateCart: build.mutation<CartState, void>({
      queryFn: () => {
        const cart = getCartFromStorage();
        const hydratedCart = updateCartTotals(cart);
        saveCartToStorage(hydratedCart);
        return { data: hydratedCart };
      },
      invalidatesTags: ['Cart'],
    }),
  }),
});

export const {
  useGetCartQuery,
  useAddToCartMutation,
  useRemoveFromCartMutation,
  useUpdateQuantityMutation,
  useClearCartMutation,
  useHydrateCartMutation,
} = cartApi;
