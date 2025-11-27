import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import api from '../../utils/api';
import './Cart.css';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
    const [showCheckoutModal, setShowCheckoutModal] = useState(false);
    const [checkoutDetails, setCheckoutDetails] = useState({
        address: '',
        phone: '',
        paymentMethod: 'cod'
    });
    const [loading, setLoading] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [error, setError] = useState(null);
    
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        setCheckoutDetails({
            ...checkoutDetails,
            [e.target.name]: e.target.value
        });
    };

    const handleCheckout = () => {
        setShowCheckoutModal(true);
    };

    const closeModal = () => {
        setShowCheckoutModal(false);
        setOrderPlaced(false);
        setError(null);
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        
        if (!checkoutDetails.address || !checkoutDetails.phone) {
            setError('Please fill in all required fields');
            return;
        }
        
        setLoading(true);
        setError(null);
        
        try {
            const response = await api.post('/orders', {
                shippingAddress: checkoutDetails.address,
                phoneNumber: checkoutDetails.phone,
                paymentMethod: checkoutDetails.paymentMethod
            });
            
            const data = response.data;
            
            clearCart();
            setOrderPlaced(true);
            setTimeout(() => {
                closeModal();
                navigate('/orders');
            }, 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="cart-empty">
                <div className="empty-cart-icon">
                    <i className="fas fa-shopping-cart"></i>
                </div>
                <h2>Your Cart is Empty</h2>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <Link to="/menu" className="browse-menu-btn">
                    <i className="fas fa-utensils"></i> Browse Menu
                </Link>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="cart-container">
                <div className="cart-items-section">
                    <h1>Your Cart <span className="item-count">({cartItems.length} items)</span></h1>
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <div key={item._id} className="cart-item">
                                <div className="item-image">
                                    <img src={item.image} alt={item.name} />
                                </div>
                                <div className="item-details">
                                    <h3>{item.name}</h3>
                                    <p className="item-price">${item.price.toFixed(2)}</p>
                                </div>
                                <div className="item-controls">
                                    <div className="quantity-controls">
                                        <button 
                                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                            className="quantity-btn"
                                            aria-label="Decrease quantity"
                                        >
                                            <i className="fas fa-minus"></i>
                                        </button>
                                        <span className="item-quantity">{item.quantity}</span>
                                        <button 
                                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                            className="quantity-btn"
                                            aria-label="Increase quantity"
                                        >
                                            <i className="fas fa-plus"></i>
                                        </button>
                                    </div>
                                    <button 
                                        onClick={() => removeFromCart(item._id)}
                                        className="remove-btn"
                                        aria-label="Remove item"
                                    >
                                        <i className="fas fa-trash-alt"></i> Remove
                                    </button>
                                </div>
                                <div className="item-total">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="clear-cart-btn" onClick={clearCart}>
                        <i className="fas fa-trash"></i> Clear Cart
                    </button>
                </div>

                <div className="cart-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-details">
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${getTotalPrice().toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Delivery Fee</span>
                            <span>$0.00</span>
                        </div>
                        <div className="summary-total">
                            <span>Total Amount</span>
                            <span>${getTotalPrice().toFixed(2)}</span>
                        </div>
                    </div>
                    <button onClick={handleCheckout} className="checkout-btn">
                        <i className="fas fa-check-circle"></i> Proceed to Checkout
                    </button>
                    <Link to="/menu" className="continue-shopping">
                        <i className="fas fa-arrow-left"></i> Continue Shopping
                    </Link>
                </div>
            </div>
            
            {/* Checkout Modal */}
            {showCheckoutModal && (
                <div className="modal-overlay">
                    <div className="checkout-modal">
                        {orderPlaced ? (
                            <div className="order-success">
                                <div className="success-icon">
                                    <i className="fas fa-check-circle"></i>
                                </div>
                                <h2>Order Placed Successfully!</h2>
                                <p>Your order has been received. Redirecting to your orders...</p>
                            </div>
                        ) : (
                            <>
                                <div className="modal-header">
                                    <h2>Complete Your Order</h2>
                                    <button className="close-modal" onClick={closeModal}>
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>
                                <div className="modal-body">
                                    {error && <div className="checkout-error">{error}</div>}
                                    <form onSubmit={handlePlaceOrder}>
                                        <div className="form-group">
                                            <label htmlFor="address">Delivery Address <span className="required">*</span></label>
                                            <textarea 
                                                id="address"
                                                name="address" 
                                                value={checkoutDetails.address} 
                                                onChange={handleInputChange}
                                                placeholder="Enter your full address"
                                                required
                                                rows="3"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="phone">Phone Number <span className="required">*</span></label>
                                            <input 
                                                id="phone"
                                                type="tel" 
                                                name="phone" 
                                                value={checkoutDetails.phone} 
                                                onChange={handleInputChange}
                                                placeholder="Enter your phone number"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="paymentMethod">Payment Method</label>
                                            <select 
                                                id="paymentMethod"
                                                name="paymentMethod" 
                                                value={checkoutDetails.paymentMethod} 
                                                onChange={handleInputChange}
                                            >
                                                <option value="cod">Cash on Delivery</option>
                                                <option value="card">Credit/Debit Card</option>
                                            </select>
                                        </div>
                                        <div className="order-total-summary">
                                            <span>Total Amount:</span>
                                            <span>${getTotalPrice().toFixed(2)}</span>
                                        </div>
                                        <button 
                                            type="submit" 
                                            className="place-order-btn"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <span>Processing...</span>
                                            ) : (
                                                <>
                                                    <i className="fas fa-check-circle"></i> Place Order
                                                </>
                                            )}
                                        </button>
                                    </form>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;