import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../../assets/assets';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h2 className="footer-brand">Sakshi Cafe</h2>
                    <p>Delicious food delivered to your doorstep.</p>
                    <div className="social-links">
                        <a href="#" className="social-link">
                            <img src={assets.facebook_icon} alt="Facebook" />
                        </a>
                        <a href="#" className="social-link">
                            <img src={assets.instagram_icon || assets.facebook_icon} alt="Instagram" />
                        </a>
                        <a href="#" className="social-link">
                            <img src={assets.twitter_icon} alt="Twitter" />
                        </a>
                    </div>
                </div>

                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/menu">Menu</Link></li>
                        <li><Link to="/mobile-app">Mobile App</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Contact Us</h3>
                    <div className="contact-info">
                        <div className="contact-info-item">
                            <div className="contact-info-icon">
                                <img src={assets.location_icon} alt="Address" />
                            </div>
                            <p>123 Food Street, Cuisine City, FC 12345</p>
                        </div>
                        <div className="contact-info-item">
                            <div className="contact-info-icon">
                                <img src={assets.phone_icon} alt="Phone" />
                            </div>
                            <p>+1 (555) 123-4567</p>
                        </div>
                        <div className="contact-info-item">
                            <div className="contact-info-icon">
                                <img src={assets.email_icon} alt="Email" />
                            </div>
                            <p>support@sakshicafe.com</p>
                        </div>
                    </div>
                </div>

                <div className="footer-section">
                    <h3>Download App</h3>
                    <div className="app-downloads">
                        <a href="#" className="store-button">
                            <img src={assets.app_store} alt="App Store" />
                        </a>
                        <a href="#" className="store-button">
                            <img src={assets.play_store} alt="Play Store" />
                        </a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Sakshi Cafe. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;