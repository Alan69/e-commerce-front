import React, { useState } from 'react';
import {
  TextInput,
  PasswordInput,
  Button,
  Stack,
  Group,
  Alert,
  Anchor,
  Divider,
  LoadingOverlay
} from '@mantine/core';
import { IconLogin, IconAlertCircle } from '@tabler/icons-react';
import { useLoginMutation } from '../store/auth/auth.api';

interface LoginFormProps {
  onLoginSuccess?: () => void;
  onSwitchToRegister?: () => void;
  className?: string;
}

const LoginForm: React.FC<LoginFormProps> = ({
  onLoginSuccess,
  onSwitchToRegister,
  className
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [login, { isLoading, error }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await login({ username, password }).unwrap();
      onLoginSuccess?.();
    } catch (err) {
      // Error is handled by RTK Query
      console.error('Login failed:', err);
    }
  };

  const handleQuickLogin = async (demoUsername: string, demoPassword: string) => {
    setUsername(demoUsername);
    setPassword(demoPassword);
    
    try {
      await login({ username: demoUsername, password: demoPassword }).unwrap();
      onLoginSuccess?.();
    } catch (err) {
      console.error('Quick login failed:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={className}>
      <Stack gap="md" style={{ position: 'relative' }}>
        <LoadingOverlay visible={isLoading} zIndex={1000} overlayProps={{ radius: "sm", blur: 2 }} />
        
        {error && (
          <Alert
            icon={<IconAlertCircle size={16} />}
            color="red"
            variant="light"
            radius="md"
          >
            {'data' in error && error.data && typeof error.data === 'object' && 'message' in error.data
              ? String(error.data.message)
              : 'Login failed. Please check your credentials and try again.'
            }
          </Alert>
        )}

        <TextInput
          label="Username"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.currentTarget.value)}
          required
          size="md"
          radius="md"
          styles={{
            label: {
              fontWeight: 600,
              fontSize: '14px',
              color: '#1a1a1a',
              marginBottom: '8px'
            },
            input: {
              borderColor: '#e9ecef',
              fontSize: '14px',
              padding: '12px 16px',
              '&:focus': {
                borderColor: '#667eea',
                boxShadow: '0 0 0 2px rgba(102, 126, 234, 0.1)'
              }
            }
          }}
        />

        <PasswordInput
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
          required
          size="md"
          radius="md"
          styles={{
            label: {
              fontWeight: 600,
              fontSize: '14px',
              color: '#1a1a1a',
              marginBottom: '8px'
            },
            input: {
              borderColor: '#e9ecef',
              fontSize: '14px',
              padding: '12px 16px',
              '&:focus': {
                borderColor: '#667eea',
                boxShadow: '0 0 0 2px rgba(102, 126, 234, 0.1)'
              }
            }
          }}
        />

        <Group justify="space-between" mt="xs">
          <Anchor
            size="sm"
            onClick={onSwitchToRegister}
            style={{
              color: '#667eea',
              textDecoration: 'none'
            }}
            className="hover:underline"
          >
            Create Account
          </Anchor>
          <Anchor
            size="sm"
            href="#"
            style={{
              color: '#667eea',
              textDecoration: 'none'
            }}
            className="hover:underline"
          >
            Forgot Password?
          </Anchor>
        </Group>

        <Button
          type="submit"
          fullWidth
          size="lg"
          leftSection={<IconLogin size={18} />}
          loading={isLoading}
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            fontWeight: 600,
            borderRadius: '12px',
            padding: '14px 24px',
            fontSize: '16px',
            marginTop: '16px'
          }}
          className="hover:scale-[1.02] transition-transform"
        >
          Sign In
        </Button>

        <Divider 
          label="Quick Login" 
          labelPosition="center"
          styles={{
            label: {
              color: '#666',
              fontSize: '14px'
            }
          }}
        />

        <Group gap="xs">
          <Button
            variant="light"
            size="sm"
            fullWidth
            onClick={() => handleQuickLogin('emilys', 'emilyspass')}
            loading={isLoading}
            style={{
              backgroundColor: '#f0f4ff',
              color: '#667eea',
              border: '1px solid #e0e7ff'
            }}
          >
            Demo User 1
          </Button>
          <Button
            variant="light"
            size="sm"
            fullWidth
            onClick={() => handleQuickLogin('michaelw', 'michaelwpass')}
            loading={isLoading}
            style={{
              backgroundColor: '#f0f4ff',
              color: '#667eea',
              border: '1px solid #e0e7ff'
            }}
          >
            Demo User 2
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

export default LoginForm;