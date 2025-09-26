import { useCallback, useEffect } from 'react';
import { 
  useGetWishlistQuery,
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useToggleWishlistMutation,
  useClearWishlistMutation,
  useHydrateWishlistMutation,
  useIsInWishlistQuery
} from '../store/wishlist/wishlist.api';
import { DummyProduct, WishlistState } from '../types';
import { notifications } from '@mantine/notifications';

interface UseWishlistReturn {
  // State
  wishlist: WishlistState | undefined;
  isLoading: boolean;
  error: any;
  
  // Item count and utilities
  itemCount: number;
  isEmpty: boolean;
  hasItems: boolean;
  
  // Actions
  addToWishlist: (product: DummyProduct, showNotification?: boolean) => Promise<void>;
  removeFromWishlist: (productId: number, showNotification?: boolean) => Promise<void>;
  toggleWishlist: (product: DummyProduct, showNotification?: boolean) => Promise<void>;
  clearWishlist: (showNotification?: boolean) => Promise<void>;
  hydrateWishlist: () => Promise<void>;
  
  // Utilities
  isInWishlist: (productId: number) => boolean;
  getWishlistItem: (productId: number) => DummyProduct | undefined;
  getWishlistItems: () => DummyProduct[];
}

interface UseWishlistOptions {
  autoHydrate?: boolean;
  showNotifications?: boolean;
}

export const useWishlist = (options: UseWishlistOptions = {}): UseWishlistReturn => {
  const { 
    autoHydrate = true, 
    showNotifications = true 
  } = options;

  // API hooks
  const { data: wishlist, isLoading, error } = useGetWishlistQuery();
  const [addToWishlistMutation] = useAddToWishlistMutation();
  const [removeFromWishlistMutation] = useRemoveFromWishlistMutation();
  const [toggleWishlistMutation] = useToggleWishlistMutation();
  const [clearWishlistMutation] = useClearWishlistMutation();
  const [hydrateWishlistMutation] = useHydrateWishlistMutation();

  // Auto-hydrate wishlist on mount
  useEffect(() => {
    if (autoHydrate) {
      hydrateWishlistMutation();
    }
  }, [autoHydrate, hydrateWishlistMutation]);

  // Computed values
  const itemCount = wishlist?.itemCount || 0;
  const isEmpty = itemCount === 0;
  const hasItems = itemCount > 0;

  // Actions with notification support
  const addToWishlist = useCallback(async (
    product: DummyProduct, 
    showNotification: boolean = showNotifications
  ) => {
    try {
      await addToWishlistMutation(product).unwrap();
      
      if (showNotification) {
        notifications.show({
          title: 'Added to Wishlist',
          message: `${product.title} has been added to your wishlist`,
          color: 'red',
          icon: '❤️',
        });
      }
    } catch (error) {
      console.error('Failed to add to wishlist:', error);
      
      if (showNotification) {
        notifications.show({
          title: 'Error',
          message: 'Failed to add item to wishlist',
          color: 'red',
        });
      }
      throw error;
    }
  }, [addToWishlistMutation, showNotifications]);

  const removeFromWishlist = useCallback(async (
    productId: number, 
    showNotification: boolean = showNotifications
  ) => {
    try {
      const productToRemove = wishlist?.items.find(item => item.id === productId);
      await removeFromWishlistMutation(productId).unwrap();
      
      if (showNotification && productToRemove) {
        notifications.show({
          title: 'Removed from Wishlist',
          message: `${productToRemove.title} has been removed from your wishlist`,
          color: 'blue',
        });
      }
    } catch (error) {
      console.error('Failed to remove from wishlist:', error);
      
      if (showNotification) {
        notifications.show({
          title: 'Error',
          message: 'Failed to remove item from wishlist',
          color: 'red',
        });
      }
      throw error;
    }
  }, [removeFromWishlistMutation, wishlist?.items, showNotifications]);

  const toggleWishlist = useCallback(async (
    product: DummyProduct, 
    showNotification: boolean = showNotifications
  ) => {
    try {
      const wasInWishlist = wishlist?.items.some(item => item.id === product.id) || false;
      await toggleWishlistMutation(product).unwrap();
      
      if (showNotification) {
        const action = wasInWishlist ? 'removed from' : 'added to';
        const color = wasInWishlist ? 'blue' : 'red';
        const icon = wasInWishlist ? '💔' : '❤️';
        
        notifications.show({
          title: wasInWishlist ? 'Removed from Wishlist' : 'Added to Wishlist',
          message: `${product.title} has been ${action} your wishlist`,
          color,
          icon,
        });
      }
    } catch (error) {
      console.error('Failed to toggle wishlist:', error);
      
      if (showNotification) {
        notifications.show({
          title: 'Error',
          message: 'Failed to update wishlist',
          color: 'red',
        });
      }
      throw error;
    }
  }, [toggleWishlistMutation, wishlist?.items, showNotifications]);

  const clearWishlist = useCallback(async (
    showNotification: boolean = showNotifications
  ) => {
    try {
      const itemCount = wishlist?.itemCount || 0;
      await clearWishlistMutation().unwrap();
      
      if (showNotification && itemCount > 0) {
        notifications.show({
          title: 'Wishlist Cleared',
          message: `All ${itemCount} item${itemCount !== 1 ? 's' : ''} removed from your wishlist`,
          color: 'blue',
        });
      }
    } catch (error) {
      console.error('Failed to clear wishlist:', error);
      
      if (showNotification) {
        notifications.show({
          title: 'Error',
          message: 'Failed to clear wishlist',
          color: 'red',
        });
      }
      throw error;
    }
  }, [clearWishlistMutation, wishlist?.itemCount, showNotifications]);

  const hydrateWishlist = useCallback(async () => {
    try {
      await hydrateWishlistMutation().unwrap();
    } catch (error) {
      console.error('Failed to hydrate wishlist:', error);
      throw error;
    }
  }, [hydrateWishlistMutation]);

  // Utility functions
  const isInWishlist = useCallback((productId: number): boolean => {
    return wishlist?.items.some(item => item.id === productId) || false;
  }, [wishlist?.items]);

  const getWishlistItem = useCallback((productId: number): DummyProduct | undefined => {
    return wishlist?.items.find(item => item.id === productId);
  }, [wishlist?.items]);

  const getWishlistItems = useCallback((): DummyProduct[] => {
    return wishlist?.items || [];
  }, [wishlist?.items]);

  return {
    // State
    wishlist,
    isLoading,
    error,
    
    // Computed values
    itemCount,
    isEmpty,
    hasItems,
    
    // Actions
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist,
    hydrateWishlist,
    
    // Utilities
    isInWishlist,
    getWishlistItem,
    getWishlistItems,
  };
};

// Hook for checking if a specific product is in wishlist (optimized for individual products)
export const useIsInWishlist = (productId: number) => {
  const { data: isInWishlist = false, isLoading } = useIsInWishlistQuery(productId);
  
  return {
    isInWishlist,
    isLoading,
  };
};

export default useWishlist;