import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './OrderHistory.css';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const { user } = useAuth();

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await api.get('/orders');
            
            if (response.data.success) {
                setOrders(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        const options = { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const handleViewOrderDetails = (order) => {
        setSelectedOrder(order);
    };

    const closeOrderDetails = () => {
        setSelectedOrder(null);
    };

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'pending':
                return 'status-pending';
            case 'processing':
                return 'status-processing';
            case 'shipped':
                return 'status-shipped';
            case 'delivered':
                return 'status-delivered';
            case 'canceled':
                return 'status-canceled';
            default:
                return '';
        }
    };

    if (loading) {
        return (
            <div className="order-history-page">
                <div className="loading">Loading your orders...</div>
            </div>
        );
    }

    return (
        <div className="order-history-page">
            <div className="order-history-container">
                <h1>My Orders</h1>
                
                {orders.length === 0 ? (
                    <div className="no-orders">
                        <div className="empty-orders-icon">
                            <i className="fas fa-shopping-bag"></i>
                        </div>
                        <h2>No Orders Yet</h2>
                        <p>Looks like you haven't placed any orders yet.</p>
                        <Link to="/menu" className="browse-menu-btn">
                            <i className="fas fa-utensils"></i> Browse Menu
                        </Link>
                    </div>
                ) : (
                    <div className="orders-list">
                        {orders.map(order => (
                            <div key={order._id} className="order-card">
                                <div className="order-header">
                                    <div className="order-id">
                                        <span>Order #{order._id.substring(0, 8)}</span>
                                    </div>
                                    <div className="order-date">
                                        {formatDate(order.createdAt)}
                                    </div>
                                </div>
                                
                                <div className="order-summary">
                                    <div className="order-items-preview">
                                        {order.items.slice(0, 2).map((item, index) => (
                                            <div key={index} className="item-preview">
                                                <img src={item.image} alt={item.name} />
                                                <div className="item-details">
                                                    <h4>{item.name}</h4>
                                                    <p>Qty: {item.quantity}</p>
                                                </div>
                                            </div>
                                        ))}
                                        
                                        {order.items.length > 2 && (
                                            <div className="more-items">
                                                +{order.items.length - 2} more items
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div className="order-total-status">
                                        <div className="order-amount">
                                            <span>Total:</span>
                                            <span className="amount">${order.totalAmount.toFixed(2)}</span>
                                        </div>
                                        <div className="order-status">
                                            <span className={`status-badge ${getStatusBadgeClass(order.orderStatus)}`}>
                                                {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="order-footer">
                                    <button 
                                        className="view-details-btn"
                                        onClick={() => handleViewOrderDetails(order)}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                
                {/* Order Details Modal */}
                {selectedOrder && (
                    <div className="modal-overlay">
                        <div className="order-details-modal">
                            <div className="modal-header">
                                <h3>Order Details (#{selectedOrder._id.substring(0, 8)})</h3>
                                <button className="close-modal" onClick={closeOrderDetails}>
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>
                            <div className="modal-body">
                                <div className="order-info-section">
                                    <div className="order-info-row">
                                        <div className="order-info-col">
                                            <h4>Order Information</h4>
                                            <p><strong>Date:</strong> {formatDate(selectedOrder.createdAt)}</p>
                                            <p>
                                                <strong>Status:</strong> 
                                                <span className={`status-badge ${getStatusBadgeClass(selectedOrder.orderStatus)}`}>
                                                    {selectedOrder.orderStatus.charAt(0).toUpperCase() + selectedOrder.orderStatus.slice(1)}
                                                </span>
                                            </p>
                                            <p><strong>Payment Method:</strong> {selectedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}</p>
                                            <p><strong>Payment Status:</strong> {selectedOrder.paymentStatus}</p>
                                        </div>
                                        <div className="order-info-col">
                                            <h4>Shipping Information</h4>
                                            <p><strong>Address:</strong> {selectedOrder.shippingAddress}</p>
                                            <p><strong>Phone:</strong> {selectedOrder.phoneNumber}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="order-items-section">
                                    <h4>Order Items</h4>
                                    <div className="order-items-list">
                                        {selectedOrder.items.map((item, index) => (
                                            <div key={index} className="order-item">
                                                <div className="order-item-image">
                                                    <img src={item.image} alt={item.name} />
                                                </div>
                                                <div className="order-item-details">
                                                    <h5>{item.name}</h5>
                                                    <p>Price: ${item.price.toFixed(2)} x {item.quantity}</p>
                                                </div>
                                                <div className="order-item-total">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                
                                <div className="order-summary-details">
                                    <div className="order-total">
                                        <span>Order Total:</span>
                                        <span>${selectedOrder.totalAmount.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <Link to="/menu" className="reorder-btn">
                                    <i className="fas fa-redo"></i> Reorder
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderHistory; 