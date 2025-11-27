import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './SellerDashboard.css';

const SellerDashboard = () => {
    const [stats, setStats] = useState({
        pendingOrders: 0,
        completedOrders: 0,
        revenue: 0,
        menuItems: 0
    });
    const [loading, setLoading] = useState(true);
    const { user, isSeller } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect if not logged in or not a seller
        if (!user) {
            navigate('/signin');
            return;
        }
        
        if (!isSeller()) {
            navigate('/');
            return;
        }
        
        // Fetch seller dashboard data
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                // This would be replaced with a real API call
                // const response = await api.get('/seller/dashboard');
                
                // Mock data for now
                setTimeout(() => {
                    setStats({
                        pendingOrders: 12,
                        completedOrders: 48,
                        revenue: 2580,
                        menuItems: 24
                    });
                    setLoading(false);
                }, 1000);
            } catch (error) {
                console.error('Error fetching seller dashboard data:', error);
                setLoading(false);
            }
        };
        
        fetchDashboardData();
    }, [user, isSeller, navigate]);

    if (loading) {
        return <div className="dashboard-loading">Loading dashboard...</div>;
    }

    return (
        <div className="seller-dashboard">
            <div className="dashboard-header">
                <h1>Seller Dashboard</h1>
                <p>Welcome back, {user.name}</p>
            </div>
            
            <div className="dashboard-stats">
                <div className="stat-card">
                    <div className="stat-icon">
                        <i className="fas fa-clipboard-list"></i>
                    </div>
                    <div className="stat-details">
                        <h3>Pending Orders</h3>
                        <p className="stat-value">{stats.pendingOrders}</p>
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">
                        <i className="fas fa-check-circle"></i>
                    </div>
                    <div className="stat-details">
                        <h3>Completed Orders</h3>
                        <p className="stat-value">{stats.completedOrders}</p>
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">
                        <i className="fas fa-dollar-sign"></i>
                    </div>
                    <div className="stat-details">
                        <h3>Total Revenue</h3>
                        <p className="stat-value">${stats.revenue}</p>
                    </div>
                </div>
                
                <div className="stat-card">
                    <div className="stat-icon">
                        <i className="fas fa-utensils"></i>
                    </div>
                    <div className="stat-details">
                        <h3>Menu Items</h3>
                        <p className="stat-value">{stats.menuItems}</p>
                    </div>
                </div>
            </div>
            
            <div className="dashboard-actions">
                <button className="dashboard-button">
                    <i className="fas fa-plus"></i> Add New Food Item
                </button>
                <button className="dashboard-button">
                    <i className="fas fa-list"></i> View Orders
                </button>
                <button className="dashboard-button">
                    <i className="fas fa-cog"></i> Settings
                </button>
            </div>
            
            <div className="dashboard-section">
                <h2>Recent Orders</h2>
                <div className="order-list">
                    <p>No recent orders to display</p>
                </div>
            </div>
        </div>
    );
};

export default SellerDashboard; 