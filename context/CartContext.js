import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const calculateCart = (items) => {
    const totalCount = items.reduce((total, item) => total + item.quantity, 0);
    setCartCount(totalCount);

    const totalPrice = items.reduce(
      (total, item) => total + (item.productId.price * item.quantity),
      0
    );
    setCartTotal(totalPrice);
  };

  useEffect(() => {
    const fetchCart = async () => {
      const sessionId = localStorage.getItem('sessionId');
      if (!sessionId) return;

      try {
        const response = await fetch(`/api/cart?sessionId=${sessionId}`);
        const cartData = await response.json();

        if (cartData?.items) {
          setCartItems(cartData.items);
          calculateCart(cartData.items);
        }
      } catch (error) {
        console.error('Failed to fetch cart:', error);
      }
    };

    fetchCart();
  }, []);

  const addToCart = async (product) => {
    const sessionId = localStorage.getItem('sessionId') || Date.now().toString();
    localStorage.setItem('sessionId', sessionId);

    try {
      const response = await fetch(`/api/cart?sessionId=${sessionId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product._id, quantity: 1 })
      });

      const updatedCart = await response.json();

      if (updatedCart?.items) {
        setCartItems(updatedCart.items);
        calculateCart(updatedCart.items);
        setIsCartOpen(true);
      }
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  const removeFromCart = async (productId) => {
    const sessionId = localStorage.getItem('sessionId');
    if (!sessionId) return;

    try {
      const response = await fetch(`/api/cart?sessionId=${sessionId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId })
      });

      const updatedCart = await response.json();

      if (updatedCart?.items) {
        setCartItems(updatedCart.items);
        calculateCart(updatedCart.items);
      }
    } catch (error) {
      console.error('Failed to remove from cart:', error);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;

    const sessionId = localStorage.getItem('sessionId');
    if (!sessionId) return;

    try {
      const response = await fetch(`/api/cart?sessionId=${sessionId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity: newQuantity })
      });

      const updatedCart = await response.json();

      if (updatedCart?.items) {
        setCartItems(updatedCart.items);
        calculateCart(updatedCart.items);
      }
    } catch (error) {
      console.error('Failed to update quantity:', error);
    }
  };

  const toggleCart = () => setIsCartOpen((prev) => !prev);

  return (
    <CartContext.Provider value={{
      cartCount,
      cartItems,
      cartTotal,
      isCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleCart
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
