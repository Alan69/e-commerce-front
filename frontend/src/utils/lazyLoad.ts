import { lazy, ComponentType } from 'react';

/**
 * Enhanced lazy loading utility with retry mechanism and error handling
 */
export const lazyLoad = <T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  retries: number = 3
): ComponentType<any> => {
  return lazy(() => {
    return new Promise<{ default: T }>((resolve, reject) => {
      const attemptImport = (retriesLeft: number) => {
        importFunc()
          .then(resolve)
          .catch((error) => {
            if (retriesLeft === 0) {
              reject(error);
              return;
            }
            
            // Retry after a delay
            setTimeout(() => {
              attemptImport(retriesLeft - 1);
            }, 1000);
          });
      };
      
      attemptImport(retries);
    });
  });
};

/**
 * Preload a lazy component
 */
export const preloadComponent = (importFunc: () => Promise<any>) => {
  importFunc().catch(() => {
    // Silently fail preloading
  });
};

/**
 * Lazy load with prefetch on hover/focus
 */
export const lazyLoadWithPrefetch = <T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>
) => {
  let componentPromise: Promise<{ default: T }> | null = null;
  
  const prefetch = () => {
    if (!componentPromise) {
      componentPromise = importFunc();
    }
    return componentPromise;
  };
  
  const LazyComponent = lazy(() => {
    if (componentPromise) {
      return componentPromise;
    }
    return importFunc();
  });
  
  return { LazyComponent, prefetch };
};