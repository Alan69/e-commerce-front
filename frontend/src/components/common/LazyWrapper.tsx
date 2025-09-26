import React, { Suspense } from 'react';
import { Container, Center } from '@mantine/core';
import LoadingSpinner from './LoadingSpinner';

interface LazyWrapperProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

const LazyWrapper: React.FC<LazyWrapperProps> = ({ 
  children, 
  fallback = (
    <Container size="xl" className="py-8">
      <Center>
        <LoadingSpinner />
      </Center>
    </Container>
  )
}) => {
  return (
    <Suspense fallback={fallback}>
      {children}
    </Suspense>
  );
};

export default LazyWrapper;