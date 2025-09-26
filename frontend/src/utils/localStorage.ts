import { CartItem, DummyProduct, STORAGE_KEYS } from '../types';
import { validateCartItems, validateWishlistItems } from './validation';

/**
 * Generic localStorage utility functions
 */
class LocalStorageManager {
  /**
   * Get item from localStorage with error handling
   */
  private static getItem<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      if (item === null) {
        return defaultValue;
      }
      return JSON.parse(item);
    } catch (error) {
      console.error(`Error reading from localStorage key "${key}":`, error);
      return defaultValue;
    }
  }

  /**
   * Set item in localStorage with error handling
   */
  private static setItem<T>(key: string, value: T): boolean {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error);
      return false;
    }
  }

  /**
   * Remove item from localStorage
   */
  private static removeItem(key: string): boolean {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing from localStorage key "${key}":`, error);
      return false;
    }
  }

  /**
   * Cart management functions
   */
  static getCartItems(): CartItem[] {
    const items = this.getItem<CartItem[]>(STORAGE_KEYS.CART, []);
    return validateCartItems(items);
  }

  static setCartItems(items: CartItem[]): boolean {
    const validatedItems = validateCartItems(items);
    return this.setItem(STORAGE_KEYS.CART, validatedItems);
  }

  static addToCart(product: DummyProduct, quantity: number = 1, selectedVariant?: string): boolean {
    const currentItems = this.getCartItems();
    const existingItemIndex = currentItems.findIndex(
      item => item.product.id === product.id && item.selectedVariant === selectedVariant
    );

    if (existingItemIndex >= 0) {
      // Update existing item quantity
      currentItems[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      currentItems.push({
        product,
        quantity,
        selectedVariant
      });
    }

    return this.setCartItems(currentItems);
  }

  static removeFromCart(productId: number, selectedVariant?: string): boolean {
    const currentItems = this.getCartItems();
    const filteredItems = currentItems.filter(
      item => !(item.product.id === productId && item.selectedVariant === selectedVariant)
    );
    return this.setCartItems(filteredItems);
  }

  static updateCartItemQuantity(productId: number, quantity: number, selectedVariant?: string): boolean {
    const currentItems = this.getCartItems();
    const itemIndex = currentItems.findIndex(
      item => item.product.id === productId && item.selectedVariant === selectedVariant
    );

    if (itemIndex >= 0) {
      if (quantity <= 0) {
        // Remove item if quantity is 0 or negative
        currentItems.splice(itemIndex, 1);
      } else {
        currentItems[itemIndex].quantity = quantity;
      }
      return this.setCartItems(currentItems);
    }

    return false;
  }

  static clearCart(): boolean {
    return this.removeItem(STORAGE_KEYS.CART);
  }

  /**
   * Wishlist management functions
   */
  static getWishlistItems(): DummyProduct[] {
    const items = this.getItem<DummyProduct[]>(STORAGE_KEYS.WISHLIST, []);
    return validateWishlistItems(items);
  }

  static setWishlistItems(items: DummyProduct[]): boolean {
    const validatedItems = validateWishlistItems(items);
    return this.setItem(STORAGE_KEYS.WISHLIST, validatedItems);
  }

  static addToWishlist(product: DummyProduct): boolean {
    const currentItems = this.getWishlistItems();
    const existingItem = currentItems.find(item => item.id === product.id);

    if (!existingItem) {
      currentItems.push(product);
      return this.setWishlistItems(currentItems);
    }

    return true; // Item already in wishlist
  }

  static removeFromWishlist(productId: number): boolean {
    const currentItems = this.getWishlistItems();
    const filteredItems = currentItems.filter(item => item.id !== productId);
    return this.setWishlistItems(filteredItems);
  }

  static isInWishlist(productId: number): boolean {
    const currentItems = this.getWishlistItems();
    return currentItems.some(item => item.id === productId);
  }

  static clearWishlist(): boolean {
    return this.removeItem(STORAGE_KEYS.WISHLIST);
  }

  /**
   * Search history management
   */
  static getSearchHistory(): string[] {
    return this.getItem<string[]>(STORAGE_KEYS.SEARCH_HISTORY, []);
  }

  static addToSearchHistory(query: string): boolean {
    if (!query.trim()) return false;

    const currentHistory = this.getSearchHistory();
    const filteredHistory = currentHistory.filter(item => item !== query);
    const newHistory = [query, ...filteredHistory].slice(0, 10); // Keep only last 10 searches

    return this.setItem(STORAGE_KEYS.SEARCH_HISTORY, newHistory);
  }

  static clearSearchHistory(): boolean {
    return this.removeItem(STORAGE_KEYS.SEARCH_HISTORY);
  }

  /**
   * User preferences management
   */
  static getUserPreferences(): Record<string, any> {
    return this.getItem<Record<string, any>>(STORAGE_KEYS.USER_PREFERENCES, {});
  }

  static setUserPreference(key: string, value: any): boolean {
    const currentPreferences = this.getUserPreferences();
    currentPreferences[key] = value;
    return this.setItem(STORAGE_KEYS.USER_PREFERENCES, currentPreferences);
  }

  static getUserPreference(key: string, defaultValue: any = null): any {
    const preferences = this.getUserPreferences();
    return preferences[key] ?? defaultValue;
  }

  /**
   * Clear all application data
   */
  static clearAllData(): boolean {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Error clearing all localStorage data:', error);
      return false;
    }
  }

  /**
   * Check if localStorage is available
   */
  static isAvailable(): boolean {
    try {
      const testKey = '__localStorage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }
}

export default LocalStorageManager;