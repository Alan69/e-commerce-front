import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  User,
  AuthTokens,
  LoginCredentials,
  RefreshTokenRequest
} from '../../types';

export const authApi = createApi({
  reducerPath: 'auth/api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
    prepareHeaders: (headers, { getState }: any) => {
      // Get access token from state and add to headers
      const token = getState()?.auth?.tokens?.accessToken;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
    credentials: 'include', // Include cookies for auth endpoints
  }),
  tagTypes: ['Auth'],
  endpoints: build => ({
    login: build.mutation<{ user: User } & AuthTokens, LoginCredentials>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
        credentials: 'include',
      }),
      invalidatesTags: ['Auth'],
    }),

    getCurrentUser: build.query<User, void>({
      query: () => ({
        url: '/auth/me',
        credentials: 'include',
      }),
      providesTags: ['Auth'],
    }),

    refreshToken: build.mutation<AuthTokens, RefreshTokenRequest>({
      query: (refreshData) => ({
        url: '/auth/refresh',
        method: 'POST',
        body: refreshData,
        credentials: 'include',
      }),
      invalidatesTags: ['Auth'],
    }),

    logout: build.mutation<void, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
        credentials: 'include',
      }),
      invalidatesTags: ['Auth'],
    }),
  }),
});

export const {
  useLoginMutation,
  useGetCurrentUserQuery,
  useRefreshTokenMutation,
  useLogoutMutation,
} = authApi;
