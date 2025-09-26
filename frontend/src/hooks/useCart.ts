import { useCallback } from 'react';
import {
  useGetCartQuery,
  useAddToCartMutation,
  useRemoveFromCartMutation,
  useUpdateQuantityMutation,
  useClearCartMutation,
  useHydrateCartMutation,
} from '../store/cart/cart.api';
import { DummyProduct } from '../types';

/**
 * Custom hook for cart state management and operations
 * Provides cart data and functions for cart manipulation with localStorage persistence
 */
export const useCart = () => {
  // Cart data query
  const { data: cart, isLoading, error, refetch } = useGetCartQuery();

  // Cart mutation hooks
  const [addToCartMutation, { isLoading: isAdding }] = useAddToCartMutation();
  const [removeFromCartMutation, { isLoading: isRemoving }] = useRemoveFromCartMutation();
  const [updateQuantityMutation, { isLoading: isUpdating }] = useUpdateQuantityMutation();
  const [clearCartMutation, { isLoading: isClearing }] = useClearCartMutation();
  const [hydrateCartMutation] = useHydrateCartMutation();

  // Cart operations
  const addToCart = useCallback(
    async (product: DummyProduct, quantity: number = 1, selectedVariant?: string) => {
      try {
        await addToCartMutation({ product, quantity, selectedVariant }).unwrap();
        return { success: true };
      } catch (error) {
        console.error('Failed to add item to cart:', error);
        return { success: false, error };
      }
    },
    [addToCartMutation]
  );

  const removeFromCart = useCallback(
    async (productId: number, selectedVariant?: string) => {
      try {
        await removeFromCartMutation({ productId, selectedVariant }).unwrap();
        return { success: true };
      } catch (error) {
        console.error('Failed to remove item from cart:', error);
        return { success: false, error };
      }
    },
    [removeFromCartMutation]
  );

  const updateQuantity = useCallback(
    async (productId: number, quantity: number, selectedVariant?: string) => {
      try {
        await updateQuantityMutation({ productId, quantity, selectedVariant }).unwrap();
        return { success: true };
      } catch (error) {
        console.error('Failed to update item quantity:', error);
        return { success: false, error };
      }
    },
    [updateQuantityMutation]
  );

  const clearCart = useCallback(async () => {
    try {
      await clearCartMutation().unwrap();
      return { success: true };
    } catch (error) {
      console.error('Failed to clear cart:', error);
      return { success: false, error };
    }
  }, [clearCartMutation]);

  const hydrateCart = useCallback(async () => {
    try {
      await hydrateCartMutation().unwrap();
      return { success: true };
    } catch (error) {
      console.error('Failed to hydrate cart:', error);
      return { success: false, error };
    }
  }, [hydrateCartMutation]);

  // Helper functions
  const isItemInCart = useCallback(
    (productId: number, selectedVariant?: string) => {
      if (!cart) return false;
      return cart.items.some(
        item => item.product.id === productId && item.selectedVariant === selectedVariant
      );
    },
    [cart]
  );

  const getItemQuantity = useCallback(
    (productId: number, selectedVariant?: string) => {
      if (!cart) return 0;
      const item = cart.items.find(
        item => item.product.id === productId && item.selectedVariant === selectedVariant
      );
      return item?.quantity || 0;
    },
    [cart]
  );

  const getCartItemCount = useCallback(() => {
    return cart?.itemCount || 0;
  }, [cart]);

  const getCartTotal = useCallback(() => {
    return cart?.total || 0;
  }, [cart]);

  const isEmpty = useCallback(() => {
    return !cart || cart.items.length === 0;
  }, [cart]);

  // Calculate subtotal for a specific item
  const getItemSubtotal = useCallback((productId: number, selectedVariant?: string) => {
    if (!cart) return 0;
    const item = cart.items.find(
      item => item.product.id === productId && item.selectedVariant === selectedVariant
    );
    if (!item) return 0;
    
    const discountedPrice = item.product.price * (1 - item.product.discountPercentage / 100);
    return Math.round(discountedPrice * item.quantity * 100) / 100;
  }, [cart]);

  return {
    // Cart data
    cart,
    items: cart?.items || [],
    total: cart?.total || 0,
    itemCount: cart?.itemCount || 0,
    
    // Loading states
    isLoading,
    isAdding,
    isRemoving,
    isUpdating,
    isClearing,
    
    // Error state
    error,
    
    // Cart operations
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    hydrateCart,
    refetch,
    
    // Helper functions
    isItemInCart,
    getItemQuantity,
    getCartItemCount,
    getCartTotal,
    getItemSubtotal,
    isEmpty,
  };
};