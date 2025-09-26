import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { 
  WishlistState, 
  DummyProduct, 
  DEFAULT_WISHLIST_STATE, 
  STORAGE_KEYS 
} from '../../types';

// Local storage utilities for wishlist persistence
const getWishlistFromStorage = (): WishlistState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.WISHLIST);
    return stored ? JSON.parse(stored) : DEFAULT_WISHLIST_STATE;
  } catch {
    return DEFAULT_WISHLIST_STATE;
  }
};

const saveWishlistToStorage = (wishlist: WishlistState): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  } catch (error) {
    console.error('Failed to save wishlist to localStorage:', error);
  }
};

const updateWishlistCount = (wishlist: WishlistState): WishlistState => {
  return {
    ...wishlist,
    itemCount: wishlist.items.length
  };
};

export const wishlistApi = createApi({
  reducerPath: 'wishlist/api',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Wishlist'],
  endpoints: build => ({
    getWishlist: build.query<WishlistState, void>({
      queryFn: () => {
        const wishlist = getWishlistFromStorage();
        return { data: updateWishlistCount(wishlist) };
      },
      providesTags: ['Wishlist'],
    }),

    addToWishlist: build.mutation<WishlistState, DummyProduct>({
      queryFn: (product) => {
        const currentWishlist = getWishlistFromStorage();
        
        // Check if product is already in wishlist
        const isAlreadyInWishlist = currentWishlist.items.some(item => item.id === product.id);
        
        if (isAlreadyInWishlist) {
          // Return current state if already in wishlist
          return { data: currentWishlist };
        }

        const updatedItems = [...currentWishlist.items, product];
        const updatedWishlist = updateWishlistCount({ 
          ...currentWishlist, 
          items: updatedItems 
        });
        
        saveWishlistToStorage(updatedWishlist);
        return { data: updatedWishlist };
      },
      invalidatesTags: ['Wishlist'],
    }),

    removeFromWishlist: build.mutation<WishlistState, number>({
      queryFn: (productId) => {
        const currentWishlist = getWishlistFromStorage();
        const updatedItems = currentWishlist.items.filter(item => item.id !== productId);
        
        const updatedWishlist = updateWishlistCount({ 
          ...currentWishlist, 
          items: updatedItems 
        });
        
        saveWishlistToStorage(updatedWishlist);
        return { data: updatedWishlist };
      },
      invalidatesTags: ['Wishlist'],
    }),

    toggleWishlist: build.mutation<WishlistState, DummyProduct>({
      queryFn: (product) => {
        const currentWishlist = getWishlistFromStorage();
        const isInWishlist = currentWishlist.items.some(item => item.id === product.id);
        
        let updatedItems: DummyProduct[];
        
        if (isInWishlist) {
          // Remove from wishlist
          updatedItems = currentWishlist.items.filter(item => item.id !== product.id);
        } else {
          // Add to wishlist
          updatedItems = [...currentWishlist.items, product];
        }
        
        const updatedWishlist = updateWishlistCount({ 
          ...currentWishlist, 
          items: updatedItems 
        });
        
        saveWishlistToStorage(updatedWishlist);
        return { data: updatedWishlist };
      },
      invalidatesTags: ['Wishlist'],
    }),

    clearWishlist: build.mutation<WishlistState, void>({
      queryFn: () => {
        const clearedWishlist = DEFAULT_WISHLIST_STATE;
        saveWishlistToStorage(clearedWishlist);
        return { data: clearedWishlist };
      },
      invalidatesTags: ['Wishlist'],
    }),

    // Wishlist hydration for app initialization
    hydrateWishlist: build.mutation<WishlistState, void>({
      queryFn: () => {
        const wishlist = getWishlistFromStorage();
        const hydratedWishlist = updateWishlistCount(wishlist);
        saveWishlistToStorage(hydratedWishlist);
        return { data: hydratedWishlist };
      },
      invalidatesTags: ['Wishlist'],
    }),

    // Check if product is in wishlist (utility query)
    isInWishlist: build.query<boolean, number>({
      queryFn: (productId) => {
        const wishlist = getWishlistFromStorage();
        const isInWishlist = wishlist.items.some(item => item.id === productId);
        return { data: isInWishlist };
      },
      providesTags: ['Wishlist'],
    }),
  }),
});

export const {
  useGetWishlistQuery,
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useToggleWishlistMutation,
  useClearWishlistMutation,
  useHydrateWishlistMutation,
  useIsInWishlistQuery,
} = wishlistApi;
