import React from 'react';
import {
  Container,
  Title,
  Text,
  Button,
  Group,
  Stack,
  Paper
} from '@mantine/core';
import { IconHome, IconSearch, IconArrowLeft } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleBrowseProducts = () => {
    navigate('/category/electronics');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px'
    }}>
      <Container size="md">
        <Paper
          p="xl"
          radius="xl"
          style={{
            background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.3)',
            textAlign: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}
        >
          <Stack gap="xl" align="center">
            {/* 404 Number */}
            <div style={{
              fontSize: '120px',
              fontWeight: 900,
              color: 'transparent',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              lineHeight: 1,
              textShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }}>
              404
            </div>

            {/* Error Message */}
            <div>
              <Title
                order={1}
                style={{
                  fontSize: '2.5rem',
                  fontWeight: 700,
                  color: '#1a1a1a',
                  marginBottom: '16px'
                }}
              >
                Oops! Page Not Found
              </Title>
              
              <Text
                size="lg"
                style={{
                  color: '#666',
                  maxWidth: '500px',
                  lineHeight: 1.6,
                  margin: '0 auto'
                }}
              >
                The page you're looking for seems to have wandered off. 
                Don't worry, it happens to the best of us! Let's get you back on track.
              </Text>
            </div>

            {/* Helpful Suggestions */}
            <Paper
              p="lg"
              radius="lg"
              style={{
                background: '#f8f9fa',
                border: '1px solid #e9ecef',
                width: '100%'
              }}
            >
              <Text fw={600} mb="md" style={{ color: '#1a1a1a' }}>
                Here's what you can do:
              </Text>
              <Stack gap="xs" align="flex-start">
                <Text size="sm" style={{ color: '#666' }}>
                  • Check if the URL is spelled correctly
                </Text>
                <Text size="sm" style={{ color: '#666' }}>
                  • Go back to the previous page
                </Text>
                <Text size="sm" style={{ color: '#666' }}>
                  • Visit our homepage to start fresh
                </Text>
                <Text size="sm" style={{ color: '#666' }}>
                  • Browse our featured products
                </Text>
              </Stack>
            </Paper>

            {/* Action Buttons */}
            <Group gap="md" justify="center">
              <Button
                size="lg"
                leftSection={<IconHome size={20} />}
                onClick={handleGoHome}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  fontWeight: 600,
                  borderRadius: '50px',
                  padding: '14px 32px',
                  fontSize: '16px'
                }}
                className="hover:scale-105 transition-transform"
              >
                Go Home
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                leftSection={<IconArrowLeft size={20} />}
                onClick={handleGoBack}
                style={{
                  borderColor: '#667eea',
                  color: '#667eea',
                  fontWeight: 600,
                  borderRadius: '50px',
                  padding: '14px 32px',
                  fontSize: '16px',
                  borderWidth: '2px'
                }}
                className="hover:scale-105 transition-transform"
              >
                Go Back
              </Button>
            </Group>

            {/* Additional Help */}
            <div style={{ marginTop: '20px' }}>
              <Text size="sm" style={{ color: '#999', marginBottom: '12px' }}>
                Still need help? Try browsing our categories:
              </Text>
              <Button
                variant="subtle"
                size="md"
                leftSection={<IconSearch size={16} />}
                onClick={handleBrowseProducts}
                style={{
                  color: '#667eea',
                  fontWeight: 500
                }}
              >
                Browse Products
              </Button>
            </div>

            {/* Fun Element */}
            <div style={{
              marginTop: '30px',
              fontSize: '24px',
              opacity: 0.6
            }}>
              🛍️ 🔍 💫
            </div>
          </Stack>
        </Paper>
      </Container>
    </div>
  );
};

export default NotFound;