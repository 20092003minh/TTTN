import { CartProvider } from '../context/CartContext';
import { CssBaseline, Box } from '@mui/material';
import Header from '../components/Header';
import CartDrawer from '../components/CartDrawer';

function MyApp({ Component, pageProps }) {
  return (
    <CartProvider>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <Box component="main" sx={{ flexGrow: 1, py: 3 }}>
          <Component {...pageProps} />
        </Box>
        <CartDrawer />
      </Box>
    </CartProvider>
  );
}

export default MyApp;