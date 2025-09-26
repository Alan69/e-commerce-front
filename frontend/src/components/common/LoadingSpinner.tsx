import React from 'react';
import { Loader, Center, Text } from '@mantine/core';

interface LoadingSpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  message?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  message = 'Loading...'
}) => {
  return (
    <Center style={{ height: '200px' }}>
      <div style={{ textAlign: 'center' }}>
        <Loader size={size} />
        {message && (
          <Text size="sm" mt="sm" c="dimmed">
            {message}
          </Text>
        )}
      </div>
    </Center>
  );
};

export default LoadingSpinner;
