import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  AuthState,
  User,
  AuthTokens,
  DEFAULT_AUTH_STATE
} from '../../types';

const authSlice = createSlice({
  name: 'auth',
  initialState: DEFAULT_AUTH_STATE,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    loginSuccess: (state, action: PayloadAction<{ user: User; tokens: AuthTokens }>) => {
      state.user = action.payload.user;
      state.tokens = action.payload.tokens;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;

      // Store tokens in localStorage for persistence
      localStorage.setItem('auth_tokens', JSON.stringify(action.payload.tokens));
    },

    logout: (state) => {
      state.user = null;
      state.tokens = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = null;

      // Clear tokens from localStorage
      localStorage.removeItem('auth_tokens');
    },

    updateUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },

    updateTokens: (state, action: PayloadAction<AuthTokens>) => {
      state.tokens = action.payload;
      // Update stored tokens
      localStorage.setItem('auth_tokens', JSON.stringify(action.payload));
    },

    initializeAuth: (state) => {
      const storedTokens = localStorage.getItem('auth_tokens');
      if (storedTokens) {
        try {
          const tokens: AuthTokens = JSON.parse(storedTokens);
          state.tokens = tokens;
          // We'll fetch user data separately
        } catch (error) {
          // Invalid stored tokens, clear them
          localStorage.removeItem('auth_tokens');
        }
      }
    },
  },
});

export const {
  setLoading,
  setError,
  loginSuccess,
  logout,
  updateUser,
  updateTokens,
  initializeAuth,
} = authSlice.actions;

export default authSlice.reducer;
