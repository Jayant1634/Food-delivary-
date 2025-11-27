import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalSellers: 0,
        totalOrders: 0,
        totalRevenue: 0,
        recentOrders: []
    });
    const [activeTab, setActiveTab] = useState('dashboard');
    const [loading, setLoading] = useState(true);
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [orderStatusLoading, setOrderStatusLoading] = useState(false);
    const { user, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [sellers, setSellers] = useState([]);
    const [userLoading, setUserLoading] = useState(false);

    useEffect(() => {
        // Redirect if not logged in or not an admin
        if (!user) {
            navigate('/signin');
            return;
        }
        
        if (!isAdmin()) {
            navigate('/');
            return;
        }
        
        // Fetch admin dashboard data
        fetchDashboardData();
        
        // Also fetch users data on initial load
        fetchUsers();
    }, [user, isAdmin, navigate]);

    // Fetch dashboard data from real backend
    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            console.log('Fetching dashboard data...');
            const response = await api.get('/admin/dashboard');
            
            console.log('Dashboard data response:', response.data);
            
            if (response.data.success) {
                const dashboardData = response.data.data;
                console.log('Setting dashboard stats:', dashboardData);
                
                setStats({
                    totalUsers: dashboardData.totalUsers || 0,
                    totalSellers: dashboardData.totalSellers || 0,
                    totalOrders: dashboardData.totalOrders || 0,
                    totalRevenue: dashboardData.totalRevenue || 0,
                    recentOrders: dashboardData.recentOrders || []
                });
                
                // Set orders to show in dashboard as well
                if (dashboardData.recentOrders && dashboardData.recentOrders.length > 0) {
                    setOrders(dashboardData.recentOrders);
                }
            } else {
                console.error('Failed to fetch dashboard data:', response.data.message);
            }
        } catch (error) {
            console.error('Error fetching admin dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    // Fetch orders when the orders tab is selected
    useEffect(() => {
        if (activeTab === 'orders') {
            fetchOrders();
        }
    }, [activeTab]);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await api.get('/orders/all');
            
            if (response.data.success) {
                setOrders(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    // Fetch users when the users tab is selected
    useEffect(() => {
        if (activeTab === 'users') {
            fetchUsers();
        }
    }, [activeTab]);

    // Fetch sellers when the sellers tab is selected
    useEffect(() => {
        if (activeTab === 'sellers') {
            fetchSellers();
        }
    }, [activeTab]);

    const fetchUsers = async () => {
        try {
            setUserLoading(true);
            console.log('Fetching users...');
            const response = await api.get('/admin/users');
            
            console.log('Users API response:', response.data);
            
            if (response.data.success) {
                setUsers(response.data.data);
                console.log('Users set:', response.data.data);
            } else {
                console.error('Failed to fetch users:', response.data.message);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setUserLoading(false);
        }
    };

    const fetchSellers = async () => {
        try {
            setUserLoading(true);
            const response = await api.get('/admin/sellers');
            
            if (response.data.success) {
                setSellers(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching sellers:', error);
        } finally {
            setUserLoading(false);
        }
    };

    const handleViewOrderDetails = (order) => {
        setSelectedOrder(order);
    };

    const closeOrderDetails = () => {
        setSelectedOrder(null);
    };

    const handleUpdateOrderStatus = async (orderId, status) => {
        try {
            setOrderStatusLoading(true);
            const response = await api.put(`/orders/${orderId}/status`, {
                orderStatus: status
            });
            
            if (response.data.success) {
                // Update the local order status
                setOrders(orders.map(order => 
                    order._id === orderId 
                        ? { ...order, orderStatus: status } 
                        : order
                ));

                // If we have a selected order, update it too
                if (selectedOrder && selectedOrder._id === orderId) {
                    setSelectedOrder({ ...selectedOrder, orderStatus: status });
                }
                
                // If we're marking as 'delivered', also mark as 'complete'
                if (status === 'delivered') {
                    await handleCompleteOrder(orderId);
                }
            }
        } catch (error) {
            console.error('Error updating order status:', error);
        } finally {
            setOrderStatusLoading(false);
        }
    };
    
    const handleCompleteOrder = async (orderId) => {
        try {
            const response = await api.put(`/orders/${orderId}/complete`);
            
            if (response.data.success) {
                // Update the local order status
                setOrders(orders.map(order => 
                    order._id === orderId 
                        ? { ...order, isCompleted: true } 
                        : order
                ));

                // If we have a selected order, update it too
                if (selectedOrder && selectedOrder._id === orderId) {
                    setSelectedOrder({ ...selectedOrder, isCompleted: true });
                }
            }
        } catch (error) {
            console.error('Error completing order:', error);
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
            case 'completed':
                return 'status-completed';
            default:
                return '';
        }
    };

    if (loading && activeTab === 'dashboard') {
        return <div className="dashboard-loading">Loading dashboard...</div>;
    }

    const renderTabContent = () => {
        switch (activeTab) {
            case 'users':
                return (
                    <div className="admin-tab-content">
                        <h2>User Management</h2>
                        {userLoading ? (
                            <div className="loading">Loading users...</div>
                        ) : (
                            <div className="user-management">
                                <div className="user-list-header">
                                    <div className="user-search">
                                        <input
                                            type="text"
                                            placeholder="Search users..." 
                                            className="search-input"
                                        />
                                        <button className="search-btn">
                                            <i className="fas fa-search"></i>
                                        </button>
                                    </div>
                                </div>

                                <div className="user-list-container">
                                    <table className="user-table">
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Role</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.length > 0 ? (
                                                users.map(user => (
                                                    <tr key={user._id}>
                                                        <td>{user.name}</td>
                                                        <td>{user.email}</td>
                                                        <td>
                                                            <span className={`role-badge ${user.role === 'buyer' ? 'user' : user.role}`}>
                                                                {user.role === 'buyer' ? 'User' : user.role}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div className="role-actions">
                                                                <select defaultValue={user.role}>
                                                                    <option value="buyer">User</option>
                                                                    <option value="seller">Seller</option>
                                                                    <option value="admin">Admin</option>
                                                                </select>
                                                                <button className="update-role-btn">
                                                                    Update
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="4" style={{ textAlign: 'center' }}>No users found</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                );
            case 'sellers':
                return (
                    <div className="admin-tab-content">
                        <h2>Seller Management</h2>
                        {userLoading ? (
                            <div className="loading">Loading sellers...</div>
                        ) : (
                            <div className="user-management">
                                <div className="user-list-header">
                                    <div className="user-search">
                                        <input
                                            type="text"
                                            placeholder="Search sellers..." 
                                            className="search-input"
                                        />
                                        <button className="search-btn">
                                            <i className="fas fa-search"></i>
                                        </button>
                                    </div>
                                </div>

                                <div className="user-list-container">
                                    <table className="user-table">
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Status</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {sellers.length > 0 ? (
                                                sellers.map(seller => (
                                                    <tr key={seller._id}>
                                                        <td>{seller.name}</td>
                                                        <td>{seller.email}</td>
                                                        <td>
                                                            <span className={`role-badge seller`}>Seller</span>
                                                        </td>
                                                        <td>
                                                            <button className="view-details-btn">
                                                                View Details
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="4" style={{ textAlign: 'center' }}>No sellers found</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                );
            case 'orders':
                return (
                    <div className="admin-tab-content">
                        <h2>Order Management</h2>
                        
                        {loading ? (
                            <div className="loading">Loading orders...</div>
                        ) : orders.length === 0 ? (
                            <div className="no-orders">
                                <p>No orders found.</p>
                            </div>
                        ) : (
                            <div className="orders-container">
                                <div className="orders-list-header">
                                    <div className="order-search">
                                        <input 
                                            type="text" 
                                            placeholder="Search orders..." 
                                            className="search-input" 
                                        />
                                    </div>
                                    <div className="order-filter">
                                        <select>
                                            <option value="all">All Orders</option>
                                            <option value="pending">Pending</option>
                                            <option value="processing">Processing</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="delivered">Delivered</option>
                                            <option value="completed">Completed</option>
                                            <option value="canceled">Canceled</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <div className="orders-table-container">
                                    <table className="orders-table">
                                        <thead>
                                            <tr>
                                                <th>Order ID</th>
                                                <th>Customer</th>
                                                <th>Date</th>
                                                <th>Total</th>
                                                <th>Status</th>
                                                <th>Completed</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {orders.map(order => (
                                                <tr key={order._id}>
                                                    <td>#{order._id.substring(0, 8)}</td>
                                                    <td>{order.user?.name || 'Unknown'}</td>
                                                    <td>{formatDate(order.createdAt)}</td>
                                                    <td>${order.totalAmount.toFixed(2)}</td>
                                                    <td>
                                                        <span className={`status-badge ${getStatusBadgeClass(order.orderStatus)}`}>
                                                            {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <span className={`completion-status ${order.isCompleted ? 'completed' : 'not-completed'}`}>
                                                            {order.isCompleted ? 'Yes' : 'No'}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <button 
                                                            className="view-order-btn"
                                                            onClick={() => handleViewOrderDetails(order)}
                                                        >
                                                            View Details
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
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
                                                    <h4>Customer Information</h4>
                                                    <p><strong>Name:</strong> {selectedOrder.user?.name || 'Unknown'}</p>
                                                    <p><strong>Email:</strong> {selectedOrder.user?.email || 'Unknown'}</p>
                                                    <p><strong>Phone:</strong> {selectedOrder.phoneNumber}</p>
                                                </div>
                                                <div className="order-info-col">
                                                    <h4>Order Information</h4>
                                                    <p><strong>Date:</strong> {formatDate(selectedOrder.createdAt)}</p>
                                                    <p><strong>Payment Method:</strong> {selectedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}</p>
                                                    <p><strong>Payment Status:</strong> {selectedOrder.paymentStatus}</p>
                                                    <p><strong>Completed:</strong> {selectedOrder.isCompleted ? 'Yes' : 'No'}</p>
                                                </div>
                                            </div>
                                            <div className="shipping-address">
                                                <h4>Shipping Address</h4>
                                                <p>{selectedOrder.shippingAddress}</p>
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
                                        
                                        <div className="order-summary">
                                            <div className="order-total">
                                                <span>Order Total:</span>
                                                <span>${selectedOrder.totalAmount.toFixed(2)}</span>
                                            </div>
                                        </div>
                                        
                                        <div className="order-status-section">
                                            <h4>Order Status</h4>
                                            <div className="status-update-form">
                                                <p>Current Status: 
                                                    <span className={`status-badge ${getStatusBadgeClass(selectedOrder.orderStatus)}`}>
                                                        {selectedOrder.orderStatus.charAt(0).toUpperCase() + selectedOrder.orderStatus.slice(1)}
                                                    </span>
                                                </p>
                                                <div className="status-update-actions">
                                                    <select 
                                                        disabled={orderStatusLoading || selectedOrder.isCompleted}
                                                        defaultValue={selectedOrder.orderStatus}
                                                        onChange={(e) => handleUpdateOrderStatus(selectedOrder._id, e.target.value)}
                                                    >
                                                        <option value="pending">Pending</option>
                                                        <option value="processing">Processing</option>
                                                        <option value="shipped">Shipped</option>
                                                        <option value="delivered">Delivered</option>
                                                        <option value="canceled">Canceled</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        {!selectedOrder.isCompleted && selectedOrder.orderStatus === 'delivered' && (
                                            <div className="complete-order-section">
                                                <button 
                                                    className="complete-order-btn"
                                                    disabled={orderStatusLoading}
                                                    onClick={() => handleCompleteOrder(selectedOrder._id)}
                                                >
                                                    Mark Order as Complete
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                );
            case 'settings':
                return (
                    <div className="admin-tab-content">
                        <h2>System Settings</h2>
                        <p>System settings features will appear here.</p>
                    </div>
                );
            default:
                return (
                    <div className="admin-dashboard-overview">
                        <div className="dashboard-stats">
                            <div className="stat-card">
                                <div className="stat-icon admin">
                                    <i className="fas fa-users"></i>
                                </div>
                                <div className="stat-details">
                                    <h3>Total Users</h3>
                                    <p className="stat-value">{stats.totalUsers || 0}</p>
                                </div>
                            </div>
                            
                            <div className="stat-card">
                                <div className="stat-icon admin">
                                    <i className="fas fa-store"></i>
                                </div>
                                <div className="stat-details">
                                    <h3>Total Sellers</h3>
                                    <p className="stat-value">{stats.totalSellers || 0}</p>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon admin">
                                    <i className="fas fa-shopping-cart"></i>
                                </div>
                                <div className="stat-details">
                                    <h3>Total Orders</h3>
                                    <p className="stat-value">{stats.totalOrders || 0}</p>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon admin">
                                    <i className="fas fa-dollar-sign"></i>
                                </div>
                                <div className="stat-details">
                                    <h3>Total Revenue</h3>
                                    <p className="stat-value">${(stats.totalRevenue || 0).toFixed(2)}</p>
                                </div>
                            </div>
                        </div>

                        <div className="dashboard-section">
                            <h2>Recent Orders</h2>
                            <button 
                                className="view-all-btn"
                                onClick={() => setActiveTab('orders')}
                            >
                                View All <i className="fas fa-arrow-right"></i>
                            </button>
                            {loading ? (
                                <div className="loading">Loading recent orders...</div>
                            ) : (
                                <div className="recent-orders">
                                    {orders.length > 0 ? (
                                        <table className="orders-table">
                                            <thead>
                                                <tr>
                                                    <th>Order ID</th>
                                                    <th>Customer</th>
                                                    <th>Date</th>
                                                    <th>Status</th>
                                                    <th>Total</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {orders.slice(0, 5).map(order => (
                                                    <tr key={order._id}>
                                                        <td>#{order._id.substring(0, 8)}</td>
                                                        <td>{order.user?.name || 'Unknown'}</td>
                                                        <td>{formatDate(order.createdAt)}</td>
                                                        <td>
                                                            <span className={`status-badge ${getStatusBadgeClass(order.orderStatus)}`}>
                                                                {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                                                            </span>
                                                        </td>
                                                        <td>${order.totalAmount.toFixed(2)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    ) : (
                                        <p>No recent orders to display</p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="admin-dashboard">
            <div className="admin-sidebar">
                <div className="sidebar-header">
                    <h2>Admin Panel</h2>
                </div>
                <ul className="sidebar-menu">
                    <li className={activeTab === 'dashboard' ? 'active' : ''}>
                        <button onClick={() => setActiveTab('dashboard')}>
                            <i className="fas fa-tachometer-alt"></i>
                            <span>Dashboard</span>
                        </button>
                    </li>
                    <li className={activeTab === 'users' ? 'active' : ''}>
                        <button onClick={() => setActiveTab('users')}>
                            <i className="fas fa-users"></i>
                            <span>Users</span>
                        </button>
                    </li>
                    <li className={activeTab === 'sellers' ? 'active' : ''}>
                        <button onClick={() => setActiveTab('sellers')}>
                            <i className="fas fa-store"></i>
                            <span>Sellers</span>
                        </button>
                    </li>
                    <li className={activeTab === 'orders' ? 'active' : ''}>
                        <button onClick={() => setActiveTab('orders')}>
                            <i className="fas fa-shopping-cart"></i>
                            <span>Orders</span>
                        </button>
                    </li>
                    <li className={activeTab === 'settings' ? 'active' : ''}>
                        <button onClick={() => setActiveTab('settings')}>
                            <i className="fas fa-cog"></i>
                            <span>Settings</span>
                        </button>
                    </li>
                </ul>
                <div className="sidebar-footer">
                    <button className="logout-button" onClick={() => navigate('/')}>
                        <i className="fas fa-home"></i>
                        <span>Back to Site</span>
                    </button>
                </div>
            </div>

            <div className="admin-content">
                <div className="admin-header">
                    <h1>Admin Dashboard</h1>
                    <div className="admin-user">
                        <span>Welcome, {user.name}</span>
                    </div>
                </div>
                
                <div className="admin-body">
                    {renderTabContent()}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;