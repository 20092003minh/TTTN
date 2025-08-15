import React, { useState, useEffect } from 'react';
import {
  Container, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Typography, Button, IconButton, Box, TextField, CircularProgress
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useRouter } from 'next/router';



export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const sessionId = typeof window !== 'undefined' ? localStorage.getItem('sessionId') : null;

  useEffect(() => {
    if (sessionId) {
      fetch(`/api/cart?sessionId=${sessionId}`)
        .then(res => res.json())
        .then(data => {
          setCart(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [sessionId]);

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) return;
    
    const updatedItems = cart.items.map(item => 
      item.productId._id === productId ? { ...item, quantity: newQuantity } : item
    );
    
    setCart({ ...cart, items: updatedItems });
    
    fetch(`/api/cart?sessionId=${sessionId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId,
        quantity: newQuantity
      })
    })
    .catch(err => console.error(err));
  };

  const removeItem = (productId) => {
    const updatedItems = cart.items.filter(item => item.productId._id !== productId);
    setCart({ ...cart, items: updatedItems });
    
    fetch(`/api/cart?sessionId=${sessionId}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId })
    })
    .catch(err => console.error(err));
  };

  const calculateTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce(
      (total, item) => total + (item.productId.price * item.quantity), 
      0
    );
  };

  if (loading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress size={60} />
      </Container>
    );
  }

  if (!sessionId || !cart || cart.items.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Giỏ hàng của bạn
        </Typography>
        <Typography variant="h6" sx={{ mb: 4 }}>
          Giỏ hàng của bạn đang trống
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          size="large"
          onClick={() => router.push('/')}
        >
          Tiếp tục mua sắm
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Giỏ hàng của bạn
      </Typography>
      
      <TableContainer component={Paper} sx={{ mb: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Sản phẩm</TableCell>
              <TableCell align="center">Đơn giá</TableCell>
              <TableCell align="center">Số lượng</TableCell>
              <TableCell align="center">Thành tiền</TableCell>
              <TableCell align="center">Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cart.items.map((item) => (
              <TableRow key={item.productId._id}>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <img 
                      src={item.productId.image || '/placeholder.jpg'} 
                      alt={item.productId.name} 
                      style={{ width: 60, height: 60, objectFit: 'cover', marginRight: 16 }}
                    />
                    <Typography variant="body1">{item.productId.name}</Typography>
                  </Box>
                </TableCell>
                <TableCell align="center">${item.productId.price.toFixed(2)}</TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IconButton 
                      size="small" 
                      onClick={() => updateQuantity(item.productId._id, item.quantity - 1)}
                    >
                      <Remove fontSize="small" />
                    </IconButton>
                    <TextField
                      value={item.quantity}
                      size="small"
                      sx={{ width: 60, mx: 1 }}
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
                  </Box>
                </TableCell>
                <TableCell align="center">
                  ${(item.productId.price * item.quantity).toFixed(2)}
                </TableCell>
                <TableCell align="center">
                  <IconButton 
                    color="error" 
                    onClick={() => removeItem(item.productId._id)}
                  >
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell colSpan={3} align="right">
                <Typography variant="h6">Tổng cộng:</Typography>
              </TableCell>
              <TableCell align="center">
                <Typography variant="h6" color="primary">
                  ${calculateTotal().toFixed(2)}
                </Typography>
              </TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button 
          variant="outlined" 
          color="primary"
          onClick={() => router.push('/')}
        >
          Tiếp tục mua sắm
        </Button>
        <Button 
          variant="contained" 
          color="primary" 
          size="large"
          onClick={() => router.push('/checkout')}
        >
          Thanh toán
        </Button>
      </Box>
    </Container>
  );
}