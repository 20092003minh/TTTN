import React from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Button,
  TextField,
  Stack,
  Badge,
  Avatar
} from '@mui/material';

import {
  Close,
  Add,
  Remove,
  DeleteOutline,
  ShoppingCart as ShoppingCartIcon
} from '@mui/icons-material';

import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const { isCartOpen, toggleCart, cartItems, cartTotal, removeFromCart, updateQuantity } = useCart();

  return (
    <Drawer
      anchor="right"
      open={isCartOpen}
      onClose={toggleCart}
      sx={{
        '& .MuiDrawer-paper': {
          width: { xs: '100%', sm: 450 },
          boxSizing: 'border-box',
          backgroundColor: '#f8f9fa',
        },
      }}
    >
      <Box sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            Giỏ hàng của bạn
          </Typography>
          <IconButton onClick={toggleCart}>
            <Close />
          </IconButton>
        </Box>
        
        <Divider sx={{ mb: 3 }} />
        
        {cartItems.length === 0 ? (
          <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <ShoppingCartIcon sx={{ fontSize: 80, color: 'grey.400', mb: 2 }} />
            <Typography variant="h6" sx={{ mb: 1 }}>Giỏ hàng của bạn đang trống</Typography>
            <Typography sx={{ color: 'text.secondary', mb: 3, textAlign: 'center' }}>
              Hãy thêm sản phẩm vào giỏ hàng để bắt đầu mua sắm
            </Typography>
            <Button 
              variant="contained" 
              color="primary"
              onClick={toggleCart}
              sx={{ px: 4, py: 1.5, borderRadius: '8px' }}
            >
              Tiếp tục mua sắm
            </Button>
          </Box>
        ) : (
          <>
            <Box sx={{ flexGrow: 1, overflowY: 'auto', mb: 3 }}>
              {cartItems.map((item) => (
                <Box
                  key={item.productId._id}
                  sx={{
                    mb: 2,
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    p: 2,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                  }}
                >
                  <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                    <Avatar 
                      src={item.productId.image} 
                      alt={item.productId.name} 
                      sx={{ width: 80, height: 80, borderRadius: '8px' }} 
                    />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                        {item.productId.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        ${item.productId.price.toFixed(2)}
                      </Typography>
                      
                      <Stack direction="row" spacing={1} sx={{ mt: 1, alignItems: 'center' }}>
                        <IconButton 
                          size="small" 
                          onClick={() => updateQuantity(item.productId._id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Remove fontSize="small" />
                        </IconButton>
                        
                        <TextField
                          value={item.quantity}
                          size="small"
                          sx={{ width: 60 }}
                          inputProps={{ 
                            style: { textAlign: 'center' },
                            min: 1,
                            max: item.productId.stock
                          }}
                          onChange={(e) => {
                            const newQty = parseInt(e.target.value) || 1;
                            updateQuantity(item.productId._id, newQty);
                          }}
                        />
                        
                        <IconButton 
                          size="small" 
                          onClick={() => updateQuantity(item.productId._id, item.quantity + 1)}
                          disabled={item.quantity >= item.productId.stock}
                        >
                          <Add fontSize="small" />
                        </IconButton>
                        
                        <IconButton 
                          size="small" 
                          color="error"
                          onClick={() => removeFromCart(item.productId._id)}
                          sx={{ ml: 'auto' }}
                        >
                          <DeleteOutline />
                        </IconButton>
                      </Stack>
                    </Box>
                  </Stack>
                </Box>
              ))}
            </Box>
            
            <Box sx={{ backgroundColor: 'white', borderRadius: '12px', p: 3, boxShadow: '0 -2px 10px rgba(0,0,0,0.05)' }}>
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="body1">Tạm tính:</Typography>
                <Typography variant="body1">${cartTotal.toFixed(2)}</Typography>
              </Stack>
              
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 3 }}>
                <Typography variant="body1">Phí vận chuyển:</Typography>
                <Typography variant="body1">$0.00</Typography>
              </Stack>
              
              <Divider sx={{ my: 2 }} />
              
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 3 }}>
                <Typography variant="h6">Tổng cộng:</Typography>
                <Typography variant="h6" color="primary">${cartTotal.toFixed(2)}</Typography>
              </Stack>
              
              <Button 
                fullWidth 
                variant="contained" 
                color="primary"
                size="large"
                sx={{ py: 1.5, borderRadius: '8px', fontWeight: 'bold' }}
              >
                Tiến hành thanh toán
              </Button>
              
              <Button 
                fullWidth 
                variant="outlined" 
                sx={{ mt: 1.5, py: 1.5, borderRadius: '8px' }}
                onClick={toggleCart}
              >
                Tiếp tục mua sắm
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Drawer>
  );
};

export default CartDrawer;
