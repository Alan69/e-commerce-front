import React, { useState } from 'react';
import {
  Group,
  Text,
  Button,
  NumberInput,
  ActionIcon,
  Image,
  Stack,
  Badge,
  Card,
  Grid,
  Rating,
  Notification
} from '@mantine/core';
import {
  IconTrash,
  IconHeart,
  IconPlus,
  IconMinus,
  IconHeartFilled
} from '@tabler/icons-react';
import { CartItem as CartItemType } from '../types';
import { useRemoveFromCartMutation } from '../store/cart/cart.api';
import { useToggleWishlistMutation, useIsInWishlistQuery } from '../store/wishlist/wishlist.api';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const [removeFromCart] = useRemoveFromCartMutation();
  const [toggleWishlist] = useToggleWishlistMutation();
  const [showNotification, setShowNotification] = useState<string | null>(null);

  const { data: isInWishlist } = useIsInWishlistQuery(item.product.id);

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity <= 0) return;
    
    try {
      // Note: Cart quantity update would need to be implemented in the cart API
      console.log('Update quantity not implemented yet:', newQuantity);
    } catch (error) {
      console.error('Failed to update quantity:', error);
    }
  };

  const handleRemove = async () => {
    try {
      await removeFromCart({ productId: item.product.id }).unwrap();
      setShowNotification('Item removed from cart');
      setTimeout(() => setShowNotification(null), 2000);
    } catch (error) {
      console.error('Failed to remove item:', error);
    }
  };

  const handleWishlistToggle = async () => {
    try {
      await toggleWishlist(item.product).unwrap();
      setShowNotification(
        isInWishlist ? 'Removed from wishlist' : 'Added to wishlist'
      );
      setTimeout(() => setShowNotification(null), 2000);
    } catch (error) {
      console.error('Failed to toggle wishlist:', error);
    }
  };

  const discountedPrice = item.product.price * (1 - item.product.discountPercentage / 100);
  const hasDiscount = item.product.discountPercentage > 0;
  const totalPrice = hasDiscount ? discountedPrice * item.quantity : item.product.price * item.quantity;

  return (
    <Card
      p="lg"
      radius="lg"
      style={{
        border: '1px solid #e9ecef',
        transition: 'all 0.3s ease',
        position: 'relative',
        background: 'white'
      }}
      className="hover:shadow-md"
    >
      {showNotification && (
        <div style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 10 }}>
          <Notification
            color={showNotification.includes('removed') ? 'red' : 'green'}
            onClose={() => setShowNotification(null)}
            withCloseButton={false}
          >
            {showNotification}
          </Notification>
        </div>
      )}

      <Grid align="center" gutter="lg">
        {/* Product Image */}
        <Grid.Col span={{ base: 12, sm: 3 }}>
          <div style={{ position: 'relative' }}>
            <Image
              src={item.product.thumbnail || item.product.images?.[0]}
              alt={item.product.title}
              radius="md"
              style={{
                maxWidth: '120px',
                maxHeight: '120px',
                objectFit: 'cover'
              }}
            />
            
            {hasDiscount && (
              <Badge
                size="sm"
                style={{
                  position: 'absolute',
                  top: '5px',
                  left: '5px',
                  background: '#ff4757',
                  color: 'white'
                }}
              >
                -{Math.round(item.product.discountPercentage)}%
              </Badge>
            )}
          </div>
        </Grid.Col>

        {/* Product Details */}
        <Grid.Col span={{ base: 12, sm: 5 }}>
          <Stack gap="xs">
            {item.product.brand && (
              <Text
                size="xs"
                style={{
                  color: '#ffd700',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
              >
                {item.product.brand}
              </Text>
            )}
            
            <Text
              fw={600}
              size="md"
              lineClamp={2}
              style={{ color: '#1a1a1a' }}
            >
              {item.product.title}
            </Text>
            
            <Group gap="xs">
              <Rating
                value={item.product.rating}
                fractions={2}
                readOnly
                size="sm"
                color="#ffd700"
              />
              <Text size="xs" style={{ color: '#666' }}>
                ({item.product.rating})
              </Text>
            </Group>

            {/* Stock Status */}
            <Group gap="xs">
              <Badge
                size="sm"
                style={{
                  background: item.product.stock > 0 ? '#28a745' : '#ff4757',
                  color: 'white'
                }}
              >
                {item.product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </Badge>
              {item.product.stock > 0 && item.product.stock < 10 && (
                <Text size="xs" style={{ color: '#ff4757' }}>
                  Only {item.product.stock} left!
                </Text>
              )}
            </Group>
          </Stack>
        </Grid.Col>

        {/* Quantity & Price */}
        <Grid.Col span={{ base: 12, sm: 4 }}>
          <Stack gap="md" align="center">
            {/* Price */}
            <Group gap="xs">
              {hasDiscount ? (
                <>
                  <Text
                    size="lg"
                    fw={700}
                    style={{ color: '#ff4757' }}
                  >
                    ${discountedPrice.toFixed(2)}
                  </Text>
                  <Text
                    size="sm"
                    style={{
                      textDecoration: 'line-through',
                      color: '#999'
                    }}
                  >
                    ${item.product.price.toFixed(2)}
                  </Text>
                </>
              ) : (
                <Text
                  size="lg"
                  fw={700}
                  style={{ color: '#1a1a1a' }}
                >
                  ${item.product.price.toFixed(2)}
                </Text>
              )}
            </Group>

            {/* Quantity Controls */}
            <Group gap="xs" justify="center">
              <ActionIcon
                variant="outline"
                size="lg"
                onClick={() => handleQuantityChange(item.quantity - 1)}
                disabled={item.quantity <= 1}
                style={{
                  borderColor: '#667eea',
                  color: '#667eea'
                }}
              >
                <IconMinus size={16} />
              </ActionIcon>
              
              <Text
                style={{
                  fontSize: '16px',
                  fontWeight: 600,
                  minWidth: '50px',
                  textAlign: 'center',
                  padding: '8px 12px',
                  border: '1px solid #e9ecef',
                  borderRadius: '8px',
                  background: '#f8f9fa'
                }}
              >
                {item.quantity}
              </Text>
              
              <ActionIcon
                variant="outline"
                size="lg"
                onClick={() => handleQuantityChange(item.quantity + 1)}
                disabled={item.quantity >= item.product.stock}
                style={{
                  borderColor: '#667eea',
                  color: '#667eea'
                }}
              >
                <IconPlus size={16} />
              </ActionIcon>
            </Group>

            {/* Total Price */}
            <Text
              size="xl"
              fw={800}
              style={{
                color: '#1a1a1a',
                textAlign: 'center'
              }}
            >
              ${totalPrice.toFixed(2)}
            </Text>

            {/* Action Buttons */}
            <Group gap="xs" justify="center">
              <ActionIcon
                variant="outline"
                size="lg"
                onClick={handleWishlistToggle}
                style={{
                  borderColor: '#ff4757',
                  color: isInWishlist ? '#ff4757' : '#ccc'
                }}
              >
                {isInWishlist ? <IconHeartFilled size={18} /> : <IconHeart size={18} />}
              </ActionIcon>
              
              <ActionIcon
                variant="outline"
                size="lg"
                onClick={handleRemove}
                style={{
                  borderColor: '#ff4757',
                  color: '#ff4757'
                }}
                className="hover:bg-red-50"
              >
                <IconTrash size={18} />
              </ActionIcon>
            </Group>
          </Stack>
        </Grid.Col>
      </Grid>
    </Card>
  );
};

export default CartItem;