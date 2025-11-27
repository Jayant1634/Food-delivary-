import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { assets } from '../../assets/assets';
import ProfileIcon from '../ProfileIcon/ProfileIcon';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user, logout, isAdmin, isSeller } = useAuth();
    const { getTotalItems, fetchCart } = useCart();
    const navigate = useNavigate();
    const location = useLocation();

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    // Refetch cart when user logs in
    useEffect(() => {
        if (user) {
            fetchCart();
        }
    }, [user]);

    const handleLogout = () => {
        logout();
        navigate('/signin');
    };

    const handleCartClick = (e) => {
        if (!user) {
            e.preventDefault();
            navigate('/signin');
            return;
        }
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className={`navbar ${isMenuOpen ? 'active' : ''}`}>
            <div className="nav-content">
                <Link to="/" className="nav-logo">
                    <span className="cafe-name">Sakshi Cafe</span>
                </Link>

                <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/menu" className="nav-link">Menu</Link>
                    <Link to="/mobile-app" className="nav-link">Mobile App</Link>
                    <Link to="/contact" className="nav-link">Contact</Link>
                </div>

                <div className="nav-right">
                    {user ? (
                        <>
                            {isAdmin() && (
                                <Link to="/admin" className="admin-link">
                                    Admin Dashboard
                                </Link>
                            )}
                            {isSeller() && (
                                <Link to="/seller" className="seller-link">
                                    Seller Dashboard
                                </Link>
                            )}
                            <Link to="/cart" className="cart-link">
                                <img src={assets.basket_icon} alt="Cart" />
                                <span className="cart-count">{getTotalItems()}</span>
                            </Link>
                            <div className="user-menu">
                                <ProfileIcon 
                                    name={user.name} 
                                    role={user.role} 
                                    className="user-avatar"
                                />
                                <div className="dropdown-content">
                                    <span className="user-name">{user.name}</span>
                                    <span className="user-role">{user.role}</span>
                                    <Link to="/profile" className="dropdown-item">
                                        <i className="dropdown-icon fa-solid fa-user"></i>
                                        My Profile
                                    </Link>
                                    <Link to="/orders" className="dropdown-item">
                                        <i className="dropdown-icon fa-solid fa-bag-shopping"></i>
                                        My Orders
                                    </Link>
                                    {isSeller() && (
                                        <Link to="/seller" className="dropdown-item">
                                            <i className="dropdown-icon fa-solid fa-store"></i>
                                            Seller Dashboard
                                        </Link>
                                    )}
                                    {isAdmin() && (
                                        <Link to="/admin" className="dropdown-item">
                                            <i className="dropdown-icon fa-solid fa-screwdriver-wrench"></i>
                                            Admin Dashboard
                                        </Link>
                                    )}
                                    <button onClick={handleLogout} className="logout-btn">
                                        <i className="dropdown-icon fa-solid fa-right-from-bracket"></i>
                                        Logout
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/cart" className="cart-link" onClick={handleCartClick}>
                                <img src={assets.basket_icon} alt="Cart" />
                                <span className="cart-count">0</span>
                            </Link>
                            <div className="auth-buttons">
                                <Link to="/signin" className="signin-btn">Sign In</Link>
                                <Link to="/signup" className="signup-btn">Sign Up</Link>
                            </div>
                        </>
                    )}
                    <button className="menu-toggle" onClick={toggleMenu}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;