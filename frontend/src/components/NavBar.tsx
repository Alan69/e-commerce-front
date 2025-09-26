import React from 'react';
import { Group, Text } from '@mantine/core';
import { NavLink } from 'react-router-dom';
import { IconShoppingBag } from '@tabler/icons-react';

const NavBar = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <NavLink to="/" style={{ textDecoration: 'none', marginRight: '2rem' }}>
        <Group gap="sm">
          <div style={{
            width: '50px',
            height: '50px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
          }}>
            <IconShoppingBag size={24} color="white" />
          </div>
          <div>
            <Text 
              style={{ 
                fontSize: '2rem',
                fontWeight: 800,
                color: '#1a1a1a',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                letterSpacing: '-1px',
                lineHeight: 1
              }}
            >
              ShopHub
            </Text>
            <Text 
              style={{ 
                fontSize: '11px',
                color: '#ffd700',
                fontWeight: 600,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginTop: '-2px'
              }}
            >
              Premium Store
            </Text>
          </div>
        </Group>
      </NavLink>
    </div>
  );
};

export default NavBar;