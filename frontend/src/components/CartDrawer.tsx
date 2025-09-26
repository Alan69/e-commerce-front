import React from 'react';
import {
  Drawer,
  Stack,
  Text,
  Button,
  Group,
  Divider,
  ScrollArea,
  Center,
  Box,
  ActionIcon,
  Badge,
  Flex,
} from '@mantine/core';
import { IconShoppingCart, IconX, IconShoppingBag } from '@tabler/icons-react';
import { useCart } from '../hooks/useCart';
import { CartItem } from './CartItem';
import { useNavigate } from 'react-router-dom';

interface CartDrawerProps {
  opened: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ opened, onClose }) => {
  const { items, total, itemCount, isEmpty, clearCart, isClearing } = useCart();
  const navigate = useNavigate();

  const handleViewCart = () => {
    onClose();
    navigate('/cart');
  };

  const handleClearCart = async () => {
    await clearCart();
  };

  const EmptyCartContent = () => (
    <Center style={{ height: '60vh' }}>
      <Stack align="center" spacing="md">
        <IconShoppingCart size={64} color="#ced4da" />
        <Text size="lg" weight={500} color="dimmed">
          Your cart is empty
        </Text>
        <Text size="sm" color="dimmed" align="center">
          Add some products to your cart to see them here
        </Text>
        <Button
          variant="light"
          leftSection={<IconShoppingBag size={16} />}
          onClick={onClose}
        >
          Continue Shopping
        </Button>
      </Stack>
    </Center>
  );

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      title={
        <Flex align="center" gap="sm">
          <IconShoppingCart size={20} />
          <Text weight={600}>Shopping Cart</Text>
          {itemCount > 0 && (
            <Badge size="sm" variant="filled" color="blue">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </Badge>
          )}
        </Flex>
      }
      position="right"
      size="md"
      padding="md"
      styles={{
        header: {
          borderBottom: '1px solid #e9ecef',
          marginBottom: 0,
        },
        body: {
          padding: 0,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      {isEmpty() ? (
        <EmptyCartContent />
      ) : (
        <Stack spacing={0} style={{ height: '100%' }}>
          {/* Cart Items */}
          <ScrollArea
            style={{ flex: 1 }}
            scrollbarSize={6}
            offsetScrollbars
          >
            <Box p="md">
              <Stack spacing="sm">
                {items.map((item, index) => (
                  <CartItem
                    key={`${item.product.id}-${item.selectedVariant || 'default'}-${index}`}
                    item={item}
                    compact={true}
                  />
                ))}
              </Stack>
            </Box>
          </ScrollArea>

          {/* Cart Summary and Actions */}
          <Box
            style={{
              borderTop: '1px solid #e9ecef',
              backgroundColor: '#f8f9fa',
            }}
            p="md"
          >
            <Stack spacing="md">
              {/* Clear Cart Option */}
              <Group position="apart">
                <Text size="sm" color="dimmed">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'} in cart
                </Text>
                <Button
                  variant="subtle"
                  size="xs"
                  color="red"
                  onClick={handleClearCart}
                  disabled={isClearing}
                  leftSection={<IconX size={14} />}
                >
                  Clear Cart
                </Button>
              </Group>

              <Divider />

              {/* Total */}
              <Group position="apart">
                <Text size="lg" weight={600}>
                  Total:
                </Text>
                <Text size="xl" weight={700} color="blue">
                  ${total.toFixed(2)}
                </Text>
              </Group>

              {/* Action Buttons */}
              <Stack spacing="sm">
                <Button
                  fullWidth
                  size="md"
                  leftSection={<IconShoppingCart size={16} />}
                  onClick={handleViewCart}
                >
                  View Cart
                </Button>
                
                <Button
                  fullWidth
                  size="md"
                  variant="light"
                  onClick={onClose}
                >
                  Continue Shopping
                </Button>
              </Stack>

              {/* Shipping Info */}
              <Text size="xs" color="dimmed" align="center">
                Free shipping on orders over $50
              </Text>
            </Stack>
          </Box>
        </Stack>
      )}
    </Drawer>
  );
};