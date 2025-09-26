import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Container, Alert, Button, Text } from '@mantine/core';
import { IconHome } from '@tabler/icons-react';

interface RouteGuardProps {
  children: React.ReactNode;
  type: 'product' | 'category';
}

const RouteGuard: React.FC<RouteGuardProps> = ({ children, type }) => {
  const params = useParams();

  // Validate product ID
  if (type === 'product') {
    const { productId } = params;
    
    // Check if productId is a valid number
    if (!productId || isNaN(Number(productId)) || Number(productId) <= 0) {
      return (
        <Container size="sm" className="py-16">
          <Alert color="red" title="Invalid Product">
            <Text className="mb-4">
              The product ID provided is not valid. Please check the URL and try again.
            </Text>
            <Button
              leftSection={<IconHome size={16} />}
              onClick={() => window.location.href = '/'}
              variant="outline"
            >
              Go to Homepage
            </Button>
          </Alert>
        </Container>
      );
    }
  }

  // Validate category name
  if (type === 'category') {
    const { categoryName } = params;
    
    // Check if category name exists and is valid format
    if (!categoryName || categoryName.trim().length === 0) {
      return <Navigate to="/" replace />;
    }

    // Check for invalid characters or patterns
    const invalidPattern = /[<>:"\/\\|?*]/;
    if (invalidPattern.test(categoryName)) {
      return <Navigate to="/" replace />;
    }
  }

  return <>{children}</>;
};

export default RouteGuard;