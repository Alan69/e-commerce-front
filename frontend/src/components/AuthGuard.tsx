import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Container, Center, Loader, Text, Button, Stack } from '@mantine/core';
import { IconLock, IconLogin } from '@tabler/icons-react';
import { useAuth } from '../contexts/AuthContext';

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  redirectTo?: string;
}

const AuthGuard: React.FC<AuthGuardProps> = ({
  children,
  requireAuth = true,
  redirectTo
}) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking auth status
  if (isLoading) {
    return (
      <Container size="sm" py="xl">
        <Center>
          <Stack align="center" gap="md">
            <Loader size="lg" />
            <Text size="sm" c="dimmed">
              Checking authentication...
            </Text>
          </Stack>
        </Center>
      </Container>
    );
  }

  // If auth is required but user is not authenticated
  if (requireAuth && !isAuthenticated) {
    // Redirect to login page with return URL
    const loginUrl = redirectTo || `/login?returnUrl=${encodeURIComponent(location.pathname + location.search)}`;

    return (
      <Container size="sm" py="xl">
        <Center>
          <Stack align="center" gap="lg">
            <IconLock size={64} color="gray" />
            <div style={{ textAlign: 'center' }}>
              <Text size="xl" fw={500}>
                Authentication Required
              </Text>
              <Text size="md" c="dimmed" mt="xs">
                Please sign in to access this page
              </Text>
            </div>
            <Button
              leftSection={<IconLogin size={16} />}
              size="lg"
              onClick={() => window.location.href = loginUrl}
            >
              Sign In
            </Button>
          </Stack>
        </Center>
      </Container>
    );
  }

  // If auth is not required but user is authenticated (for login page redirect)
  if (!requireAuth && isAuthenticated) {
    const returnUrl = new URLSearchParams(location.search).get('returnUrl') || '/';
    return <Navigate to={returnUrl} replace />;
  }

  return <>{children}</>;
};

export default AuthGuard;
