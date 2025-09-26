import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CategoryResponse, Category } from '../../types';

export const categoriesApi = createApi({
  reducerPath: 'categories/api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
  }),
  tagTypes: ['Categories'],
  keepUnusedDataFor: 900, // Keep categories cached for 15 minutes (they rarely change)
  refetchOnMountOrArgChange: 1800, // Only refetch if data is older than 30 minutes
  refetchOnFocus: false,
  refetchOnReconnect: false, // Categories don't change often, no need to refetch on reconnect
  endpoints: build => ({
    getCategories: build.query<CategoryResponse[], void>({
      query: () => '/products/categories',
      providesTags: ['Categories'],
      transformResponse: (response: CategoryResponse[]) => {
        // Sort categories alphabetically for consistent UI
        return response.sort((a, b) => a.name.localeCompare(b.name));
      },
    }),
    getCategoryList: build.query<string[], void>({
      query: () => '/products/category-list',
      providesTags: ['Categories'],
      transformResponse: (response: string[]) => {
        // Sort category list alphabetically
        return response.sort();
      },
    }),
  }),
});

// Category mapping utilities for navigation structure
export const mapCategoriesToNavigation = (categories: CategoryResponse[]): Category[] => {
  return categories.map((category, index) => ({
    id: index + 1,
    name: category.name,
    slug: category.slug,
    subcategories: [] // DummyJSON doesn't have subcategories, so we'll keep this empty
  }));
};

export const mapCategoryListToNavigation = (categoryList: string[]): Category[] => {
  return categoryList.map((categoryName, index) => ({
    id: index + 1,
    name: categoryName.charAt(0).toUpperCase() + categoryName.slice(1).replace('-', ' '),
    slug: categoryName,
    subcategories: []
  }));
};

export const {
  useGetCategoriesQuery,
  useGetCategoryListQuery,
} = categoriesApi;
