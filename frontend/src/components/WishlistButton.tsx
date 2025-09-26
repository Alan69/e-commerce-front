import React, { useState } from 'react';
import { ActionIcon, Notification } from '@mantine/core';
import { IconHeart, IconHeartFilled } from '@tabler/icons-react';
import { DummyProduct } from '../types';
import { useToggleWishlistMutation, useIsInWishlistQuery } from '../store/wishlist/wishlist.api';

interface WishlistButtonProps {
  product: DummyProduct;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'filled' | 'outline' | 'light' | 'subtle' | 'transparent';
  color?: string;
  className?: string;
}

const WishlistButton: React.FC<WishlistButtonProps> = ({ 
  product, 
  size = 'md',
  variant = 'outline',
  color = 'red',
  className
}) => {
  const [toggleWishlist, { isLoading }] = useToggleWishlistMutation();
  const { data: isInWishlist = false } = useIsInWishlistQuery(product.id);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      await toggleWishlist(product.id).unwrap();
      setShowNotification(
        isInWishlist ? 'Removed from wishlist' : 'Added to wishlist'
      );
      setTimeout(() => setShowNotification(null), 2000);
    } catch (error) {
      console.error('Failed to toggle wishlist:', error);
      setShowNotification('Something went wrong');
      setTimeout(() => setShowNotification(null), 2000);
    }
  };

  // Dynamic styling based on state
  const getButtonStyles = () => {
    if (variant === 'filled') {
      return {
        background: isInWishlist ? '#ff4757' : 'white',
        borderColor: '#ff4757',
        color: isInWishlist ? 'white' : '#ff4757',
        '&:hover': {
          background: isInWishlist ? '#ff3742' : '#fff5f5'
        }
      };
    } else if (variant === 'outline') {
      return {
        borderColor: '#ff4757',
        color: isInWishlist ? '#ff4757' : '#ccc',
        background: 'transparent',
        '&:hover': {
          background: 'rgba(255, 71, 87, 0.1)',
          borderColor: '#ff4757',
          color: '#ff4757'
        }
      };
    } else if (variant === 'light') {
      return {
        background: isInWishlist ? 'rgba(255, 71, 87, 0.1)' : 'rgba(204, 204, 204, 0.1)',
        color: isInWishlist ? '#ff4757' : '#ccc',
        border: 'none',
        '&:hover': {
          background: 'rgba(255, 71, 87, 0.2)'
        }
      };
    } else {
      return {
        background: 'transparent',
        color: isInWishlist ? '#ff4757' : '#ccc',
        border: 'none',
        '&:hover': {
          background: 'rgba(255, 71, 87, 0.1)',
          color: '#ff4757'
        }
      };
    }
  };

  const iconSize = {
    xs: 14,
    sm: 16,
    md: 18,
    lg: 20,
    xl: 24
  }[size];

  return (
    <>
      {showNotification && (
        <div style={{ 
          position: 'fixed', 
          top: '20px', 
          right: '20px', 
          zIndex: 1000 
        }}>
          <Notification
            color={showNotification.includes('Added') ? 'red' : 'gray'}
            onClose={() => setShowNotification(null)}
            withCloseButton={false}
          >
            {showNotification}
          </Notification>
        </div>
      )}
      
      <ActionIcon
        size={size}
        variant={variant}
        loading={isLoading}
        onClick={handleToggle}
        className={className}
        style={{
          ...getButtonStyles(),
          transition: 'all 0.3s ease',
          borderWidth: variant === 'outline' ? '2px' : '0',
          transform: isInWishlist ? 'scale(1.05)' : 'scale(1)',
          filter: isInWishlist ? 'drop-shadow(0 2px 8px rgba(255, 71, 87, 0.3))' : 'none'
        }}
        aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        {isInWishlist ? (
          <IconHeartFilled 
            size={iconSize} 
            style={{ 
              color: variant === 'filled' ? 'white' : '#ff4757',
              filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))'
            }} 
          />
        ) : (
          <IconHeart 
            size={iconSize} 
            style={{ 
              color: variant === 'filled' ? '#ff4757' : '#ccc',
              transition: 'color 0.3s ease'
            }} 
          />
        )}
      </ActionIcon>
    </>
  );
};

export default WishlistButton;