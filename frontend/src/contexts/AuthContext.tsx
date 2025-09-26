import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { useGetCurrentUserQuery } from '../store/auth/auth.api';
import { useAppDispatch } from '../hooks/useAppDispatch';
import {
  initializeAuth,
  loginSuccess,
  logout,
  setLoading,
  setError
} from '../store/auth/auth.slice';
import { RootState } from '../store';

interface AuthContextType {
  isAuthenticated: boolean;
  user: any;
  isLoading: boolean;
  error: string | null;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const { user, tokens, isAuthenticated, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  // Try to get current user if we have tokens
  const { data: currentUser, isLoading: userLoading } = useGetCurrentUserQuery(undefined, {
    skip: !tokens?.accessToken || isAuthenticated,
  });

  // Initialize auth on app start
  useEffect(() => {
    dispatch(initializeAuth());
  }, [dispatch]);

  // Update user data when fetched
  useEffect(() => {
    if (currentUser && tokens && !isAuthenticated) {
      dispatch(loginSuccess({
        user: currentUser,
        tokens,
      }));
    }
  }, [currentUser, tokens, isAuthenticated, dispatch]);

  // Set loading state based on user query
  useEffect(() => {
    if (userLoading && !isAuthenticated) {
      dispatch(setLoading(true));
    } else if (!userLoading) {
      dispatch(setLoading(false));
    }
  }, [userLoading, isAuthenticated, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(setError(null));
  };

  const value: AuthContextType = {
    isAuthenticated,
    user,
    isLoading: isLoading || userLoading,
    error,
    logout: handleLogout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
