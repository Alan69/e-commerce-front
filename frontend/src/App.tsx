import { Route, Routes, Navigate } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import LazyWrapper from './components/common/LazyWrapper';
import RouteGuard from './components/common/RouteGuard';
import { AuthProvider } from './contexts/AuthContext';
import { lazyLoad } from './utils/lazyLoad';

// Lazy load page components with enhanced loading
const HomePage = lazyLoad(() => import('./pages/HomePage'));
const CategoryPage = lazyLoad(() => import('./pages/CategoryPage'));
const ProductDetailPage = lazyLoad(() => import('./pages/ProductDetailPage'));
const SearchResultsPage = lazyLoad(() => import('./pages/SearchResultsPage'));
const WishlistPage = lazyLoad(() => import('./pages/WishlistPage'));
const CartPage = lazyLoad(() => import('./pages/CartPage'));
const LoginPage = lazyLoad(() => import('./pages/LoginPage'));
const NotFound = lazyLoad(() => import('./pages/NotFound'));

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Login Route - outside RootLayout for full screen */}
        <Route
          path="/login"
          element={
            <LazyWrapper>
              <LoginPage />
            </LazyWrapper>
          }
        />

        <Route element={<RootLayout />}>
          {/* Home Route */}
          <Route
            path="/"
            element={
              <LazyWrapper>
                <HomePage />
              </LazyWrapper>
            }
          />

          {/* Search Routes */}
          <Route 
            path="/search" 
            element={
              <LazyWrapper>
                <SearchResultsPage />
              </LazyWrapper>
            } 
          />

          {/* Product Detail Routes with validation */}
          <Route 
            path="/product/:productId" 
            element={
              <RouteGuard type="product">
                <LazyWrapper>
                  <ProductDetailPage />
                </LazyWrapper>
              </RouteGuard>
            } 
          />

          {/* Category Routes */}
          <Route 
            path="/category/:categoryName" 
            element={
              <RouteGuard type="category">
                <LazyWrapper>
                  <CategoryPage />
                </LazyWrapper>
              </RouteGuard>
            } 
          />

          {/* Legacy gender-based routes - redirect to categories */}
          <Route path="/women" element={<Navigate to="/category/womens-clothing" replace />} />
          <Route path="/men" element={<Navigate to="/category/mens-clothing" replace />} />
          <Route path="/kids" element={<Navigate to="/category/kids" replace />} />

          {/* Legacy nested routes - redirect to simplified structure */}
          <Route 
            path="/:page/category/:categoryName" 
            element={<Navigate to="/category/:categoryName" replace />}
          />
          <Route
            path="/:page/category/:categoryName/subcategory/:subcategoryName"
            element={<Navigate to="/category/:categoryName" replace />}
          />
          <Route
            path="/:page/category/:categoryName/subcategory/:subcategoryName/:productName"
            element={<Navigate to="/category/:categoryName" replace />}
          />

          {/* User Account Routes */}
          <Route 
            path="/wishlist" 
            element={
              <LazyWrapper>
                <WishlistPage />
              </LazyWrapper>
            } 
          />
          <Route 
            path="/cart" 
            element={
              <LazyWrapper>
                <CartPage />
              </LazyWrapper>
            } 
          />

          {/* 404 Route - must be last */}
          <Route 
            path="*" 
            element={
              <LazyWrapper>
                <NotFound />
              </LazyWrapper>
            } 
          />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
