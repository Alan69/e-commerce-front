import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { 
  DummyProduct, 
  ProductsResponse, 
  ProductsParams, 
  SearchParams, 
  CategoryParams 
} from '../../types';

export const productsApi = createApi({
  reducerPath: 'products/api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
  }),
  tagTypes: ['Products', 'Product', 'CategoryProducts', 'SearchResults'],
  keepUnusedDataFor: 300, // Keep cached data for 5 minutes
  refetchOnMountOrArgChange: 600, // Refetch if data is older than 10 minutes
  refetchOnFocus: false, // Don't refetch on window focus
  refetchOnReconnect: true, // Refetch on network reconnect
  endpoints: build => ({
    getProducts: build.query<ProductsResponse, ProductsParams>({
      query: ({ limit = 30, skip = 0, select, sortBy, order } = {}) => ({
        url: '/products',
        params: {
          limit,
          skip,
          ...(select && { select }),
          ...(sortBy && { sortBy }),
          ...(order && { order })
        },
      }),
      providesTags: (result, error, arg) => [
        'Products',
        ...(result?.products || []).map(({ id }) => ({ type: 'Product' as const, id }))
      ],
      // Transform response to normalize data
      transformResponse: (response: ProductsResponse) => ({
        ...response,
        products: response.products.map(product => ({
          ...product,
          // Pre-calculate discounted price for better performance
          discountedPrice: product.price * (1 - product.discountPercentage / 100)
        }))
      }),
      // Selective field fetching for better performance
      serializeQueryArgs: ({ queryArgs, endpointName }) => {
        const { limit, skip, select, sortBy, order } = queryArgs;
        return `${endpointName}-${limit}-${skip}-${select || 'all'}-${sortBy || 'none'}-${order || 'asc'}`;
      },
    }),
    getProduct: build.query<DummyProduct, number>({
      query: (id) => `/products/${id}`,
      providesTags: (result, error, id) => [{ type: 'Product', id }],
      keepUnusedDataFor: 600, // Keep individual products cached longer (10 minutes)
      transformResponse: (response: DummyProduct) => ({
        ...response,
        discountedPrice: response.price * (1 - response.discountPercentage / 100)
      }),
    }),
    searchProducts: build.query<ProductsResponse, SearchParams>({
      query: ({ q, limit = 30, skip = 0 }) => ({
        url: '/products/search',
        params: { q, limit, skip },
      }),
      providesTags: (result, error, arg) => [
        { type: 'SearchResults', id: arg.q },
        ...(result?.products || []).map(({ id }) => ({ type: 'Product' as const, id }))
      ],
      keepUnusedDataFor: 180, // Keep search results for 3 minutes
      transformResponse: (response: ProductsResponse) => ({
        ...response,
        products: response.products.map(product => ({
          ...product,
          discountedPrice: product.price * (1 - product.discountPercentage / 100)
        }))
      }),
    }),
    getProductsByCategory: build.query<ProductsResponse, CategoryParams>({
      query: ({ category, limit = 30, skip = 0 }) => ({
        url: `/products/category/${category}`,
        params: { limit, skip },
      }),
      providesTags: (result, error, arg) => [
        { type: 'CategoryProducts', id: arg.category },
        ...(result?.products || []).map(({ id }) => ({ type: 'Product' as const, id }))
      ],
      keepUnusedDataFor: 300, // Keep category results for 5 minutes
      transformResponse: (response: ProductsResponse) => ({
        ...response,
        products: response.products.map(product => ({
          ...product,
          discountedPrice: product.price * (1 - product.discountPercentage / 100)
        }))
      }),
    }),
    // Prefetch related products
    prefetchRelatedProducts: build.query<ProductsResponse, { category: string; excludeId?: number }>({
      query: ({ category, excludeId }) => ({
        url: `/products/category/${category}`,
        params: { limit: 4 },
      }),
      transformResponse: (response: ProductsResponse, meta, arg) => ({
        ...response,
        products: response.products
          .filter(product => product.id !== arg.excludeId)
          .slice(0, 4)
          .map(product => ({
            ...product,
            discountedPrice: product.price * (1 - product.discountPercentage / 100)
          }))
      }),
      providesTags: (result, error, arg) => [
        { type: 'CategoryProducts', id: `${arg.category}-related` },
      ],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useSearchProductsQuery,
  useGetProductsByCategoryQuery,
  usePrefetchRelatedProductsQuery,
  useLazyGetProductsQuery,
  useLazySearchProductsQuery,
  useLazyGetProductsByCategoryQuery,
} = productsApi;
