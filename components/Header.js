import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Badge, Box } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { cartCount, toggleCart } = useCart();

  return (
    <AppBar 
      position="sticky" 
      sx={{ backgroundColor: 'white', color: 'black', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}
    >
      <Toolbar>
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ flexGrow: 1, fontWeight: 'bold' }}
        >
          MINHSHOP.COM 
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Typography variant="body1" sx={{ cursor: 'pointer' }}>Trang chủ</Typography>
          <Typography variant="body1" sx={{ cursor: 'pointer' }}>Sản phẩm</Typography>
          <Typography variant="body1" sx={{ cursor: 'pointer' }}>Giới thiệu</Typography>
          <Typography variant="body1" sx={{ cursor: 'pointer' }}>Liên hệ</Typography>
          
          <IconButton 
            color="inherit" 
            onClick={toggleCart}
            sx={{ position: 'relative' }}
          >
            <Badge badgeContent={cartCount} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
