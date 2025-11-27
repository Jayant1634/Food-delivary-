import React from 'react';
import { assets } from '../../assets/assets';
import './MobileApp.css';

const MobileApp = () => {
    return (
        <div className="mobile-app-page">
            {/* Hero Section */}
            <div className="app-hero">
                <div className="app-hero-content">
                    <div className="app-hero-text">
                        <h1>Order Delicious Food Right From Your Phone</h1>
                        <p>Download our mobile app today and enjoy exclusive offers, live order tracking, and a seamless ordering experience.</p>
                        <div className="app-store-buttons">
                            <a href="#" className="app-store-button">
                                <img src={assets.app_store} alt="App Store" />
                            </a>
                            <a href="#" className="app-store-button">
                                <img src={assets.play_store} alt="Play Store" />
                            </a>
                        </div>
                    </div>
                    <div className="app-hero-image">
                        <div className="phone-mockup">
                            {/* Add a placeholder phone mockup image with food delivery app screenshot */}
                            <img src="https://cdn.dribbble.com/users/1615584/screenshots/15378782/media/f8bc0e4b85e28f320695518d1d7a6abe.jpg" alt="Mobile App Interface" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="app-features">
                <div className="features-header">
                    <h2>Why Use Our App?</h2>
                    <p>Enjoy these amazing features designed to make your food ordering experience better.</p>
                </div>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">
                            <i className="fas fa-mobile-alt"></i>
                        </div>
                        <h3>Easy Ordering</h3>
                        <p>Browse and order your favorite food with just a few taps.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <i className="fas fa-map-marker-alt"></i>
                        </div>
                        <h3>Real-time Tracking</h3>
                        <p>Track your order in real-time from kitchen to your doorstep.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <i className="fas fa-percent"></i>
                        </div>
                        <h3>Exclusive Offers</h3>
                        <p>Get access to app-only discounts and promotions.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <i className="fas fa-clock"></i>
                        </div>
                        <h3>Save Time</h3>
                        <p>Quick reordering of your favorite meals with saved preferences.</p>
                    </div>
                </div>
            </div>

            {/* Download Section */}
            <div className="app-download">
                <div className="download-content">
                    <div className="download-image">
                        <img src="https://img.freepik.com/free-vector/mobile-application-development-background_23-2148683010.jpg" alt="App Download" />
                    </div>
                    <div className="download-text">
                        <h2>Get Started Today</h2>
                        <p>Download our mobile app now and get 20% off on your first order with code <span className="promo-code">WELCOME20</span></p>
                        <div className="download-steps">
                            <div className="step">
                                <div className="step-number">1</div>
                                <p>Download the app</p>
                            </div>
                            <div className="step">
                                <div className="step-number">2</div>
                                <p>Create an account</p>
                            </div>
                            <div className="step">
                                <div className="step-number">3</div>
                                <p>Start ordering!</p>
                            </div>
                        </div>
                        <div className="qr-code">
                            <div className="qr-image">
                                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://example.com/app" alt="QR Code" />
                            </div>
                            <div className="qr-text">
                                <p>Scan this QR code to download</p>
                                <div className="app-store-buttons">
                                    <a href="#" className="app-store-button">
                                        <img src={assets.app_store} alt="App Store" />
                                    </a>
                                    <a href="#" className="app-store-button">
                                        <img src={assets.play_store} alt="Play Store" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MobileApp;