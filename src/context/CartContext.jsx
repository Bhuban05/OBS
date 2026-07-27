import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (book, quantity = 1) => {
    const existingItem = cartItems.find((item) => item.book === book.id);
    if (existingItem && existingItem.quantity + quantity > book.stock) {
      toast.error(`Only ${book.stock} items available`);
      return;
    }
    if (!existingItem && quantity > book.stock) {
      toast.error(`Only ${book.stock} items available`);
      return;
    }
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.book === book.id);
      
      if (existing) {
        return prevItems.map((item) =>
          item.book === book.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, {
          book: book.id,
          title: book.title,
          price: parseFloat(book.price),
          quantity,
          coverImage: book.cover_image,
          stock: book.stock,
        }];
      }
    });
  };

  const removeFromCart = (bookId) => {
    const item = cartItems.find(item => item.book === bookId);
    if (item) {
      toast.success(`Removed ${item.title} from cart`);
    }
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.book !== bookId)
    );
  };

  const updateQuantity = (bookId, quantity) => {
    if (quantity < 1) {
      removeFromCart(bookId);
      return;
    }
    
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.book === bookId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    toast.success('Cart cleared');
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getTotalItems,
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};