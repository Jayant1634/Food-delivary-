import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import api from '../utils/api';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [totalItems, setTotalItems] = useState(0);
    const [totalPrice, setTotalPrice] = useState(0);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    // Fetch cart data when user changes
    useEffect(() => {
        if (user) {
            fetchCart();
        } else {
            // Clear cart when user logs out
            setCartItems([]);
            setTotalItems(0);
            setTotalPrice(0);
        }
    }, [user]);

    // Fetch user's cart from the backend
    const fetchCart = async () => {
        if (!user) return;
        
        try {
            setLoading(true);
            const response = await api.get('/cart');
            const cart = response.data.data;
            
            setCartItems(cart.items || []);
            setTotalItems(cart.totalItems || 0);
            setTotalPrice(cart.totalAmount || 0);
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async (item) => {
        // If user is not authenticated, redirect to signin
        if (!user) {
            navigate('/signin');
            return;
        }

        try {
            setLoading(true);
            
            // Send complete food item data instead of just ID
            // This will help backend handle items with string IDs
            const response = await api.post('/cart', {
                foodId: item._id,
                name: item.name,
                price: item.price,
                image: item.image,
                description: item.description,
                category: item.category,
                quantity: 1
            });
            
            const updatedCart = response.data.data;
            setCartItems(updatedCart.items || []);
            setTotalItems(updatedCart.totalItems || 0);
            setTotalPrice(updatedCart.totalAmount || 0);
        } catch (error) {
            console.error('Error adding to cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const removeFromCart = async (itemId) => {
        if (!user) return;
        
        try {
            setLoading(true);
            const response = await api.delete(`/cart/${itemId}`);
            
            const updatedCart = response.data.data;
            setCartItems(updatedCart.items || []);
            setTotalItems(updatedCart.totalItems || 0);
            setTotalPrice(updatedCart.totalAmount || 0);
        } catch (error) {
            console.error('Error removing from cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateQuantity = async (itemId, newQuantity) => {
        if (!user) return;
        
        if (newQuantity < 1) {
            removeFromCart(itemId);
            return;
        }
        
        try {
            setLoading(true);
            const response = await api.put(`/cart/${itemId}`, {
                quantity: newQuantity
            });
            
            const updatedCart = response.data.data;
            setCartItems(updatedCart.items || []);
            setTotalItems(updatedCart.totalItems || 0);
            setTotalPrice(updatedCart.totalAmount || 0);
        } catch (error) {
            console.error('Error updating cart item quantity:', error);
        } finally {
            setLoading(false);
        }
    };

    const clearCart = async () => {
        if (!user) return;
        
        try {
            setLoading(true);
            const response = await api.delete('/cart');
            
            const updatedCart = response.data.data;
            setCartItems(updatedCart.items || []);
            setTotalItems(updatedCart.totalItems || 0);
            setTotalPrice(updatedCart.totalAmount || 0);
        } catch (error) {
            console.error('Error clearing cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const getTotalItems = () => {
        return totalItems;
    };

    const getTotalPrice = () => {
        return totalPrice;
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            loading,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getTotalItems,
            getTotalPrice,
            fetchCart
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};