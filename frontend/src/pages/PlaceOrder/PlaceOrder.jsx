import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import './PlaceOrder.css';

const PlaceOrder = () => {
    const { user } = useAuth();
    const { cartItems, getTotalPrice, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [orderDetails, setOrderDetails] = useState({
        address: '',
        phone: '',
        paymentMethod: 'cod'
    });

    const handleInputChange = (e) => {
        setOrderDetails({
            ...orderDetails,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Simulated order placement - replace with actual API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            clearCart();
            navigate('/');
            // Show success message
        } catch (error) {
            console.error('Error placing order:', error);
            // Show error message
        }

        setLoading(false);
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="place-order">
            <div className="order-container">
                <div className="order-summary">
                    <h2>Order Summary</h2>
                    <div className="order-items">
                        {cartItems.map(item => (
                            <div key={item._id} className="order-item">
                                <img src={item.image} alt={item.name} />
                                <div className="item-details">
                                    <h3>{item.name}</h3>
                                    <p>Quantity: {item.quantity}</p>
                                    <p className="item-price">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="order-total">
                        <span>Total Amount:</span>
                        <span className="total-price">${getTotalPrice().toFixed(2)}</span>
                    </div>
                </div>

                <div className="delivery-details">
                    <h2>Delivery Details</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Delivery Address</label>
                            <textarea
                                name="address"
                                value={orderDetails.address}
                                onChange={handleInputChange}
                                required
                                placeholder="Enter your full delivery address"
                                rows="3"
                            />
                        </div>

                        <div className="form-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={orderDetails.phone}
                                onChange={handleInputChange}
                                required
                                placeholder="Enter your phone number"
                            />
                        </div>

                        <div className="form-group">
                            <label>Payment Method</label>
                            <select
                                name="paymentMethod"
                                value={orderDetails.paymentMethod}
                                onChange={handleInputChange}
                                required
                            >
                                <option value="cod">Cash on Delivery</option>
                                <option value="card">Credit/Debit Card</option>
                            </select>
                        </div>

                        <button 
                            type="submit" 
                            className="place-order-btn"
                            disabled={!cartItems.length}
                        >
                            Place Order
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PlaceOrder;