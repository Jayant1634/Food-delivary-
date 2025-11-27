import React, { useState } from 'react';
import './Contact.css';
import { assets } from '../../assets/assets';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    // Open source images for the contact page
    const contactImages = {
        hero: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        map: "https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/pin-s+FF6B35(0,0)/0,0,13,0/600x400?access_token=pk.eyJ1IjoiZXhhbXBsZXVzZXIiLCJhIjoiY2xhdGFzcmZ0MWx4bjN5bXJ5MTVwaGU0NyJ9.ZEIf3z2hvF9DAyX4CtrJVQ",
        location: "https://cdn-icons-png.flaticon.com/512/1176/1176887.png",
        phone: "https://cdn-icons-png.flaticon.com/512/159/159832.png",
        email: "https://cdn-icons-png.flaticon.com/512/3178/3178158.png",
        logo: "https://cdn-icons-png.flaticon.com/512/4039/4039232.png"
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        
        // Simulate sending message
        setTimeout(() => {
            setStatus('sent');
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
            setTimeout(() => setStatus(''), 3000);
        }, 1500);
    };

    return (
        <div className="contact-page">
            <div 
                className="contact-hero" 
                style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${contactImages.hero})` }}
            >
                <div className="contact-hero-content">
                    <img src={contactImages.logo} alt="Food Delivery Logo" className="contact-hero-logo" />
                    <h1>Contact Us</h1>
                    <p>We'd love to hear from you! Send us a message and we'll respond as soon as possible.</p>
                </div>
            </div>

            <div className="contact-container">
                <div className="contact-info-section">
                    <h2>Get In Touch</h2>
                    <p>Have a question or want to work with us? Feel free to reach out through any of the channels below.</p>
                    
                    <div className="contact-details">
                        <div className="contact-item">
                            <div className="contact-icon">
                                <img src={contactImages.location} alt="Location" />
                            </div>
                            <div className="contact-text">
                                <h3>Visit Us</h3>
                                <p>123 Food Street, Cuisine City, FC 12345</p>
                            </div>
                        </div>
                        
                        <div className="contact-item">
                            <div className="contact-icon">
                                <img src={contactImages.phone} alt="Phone" />
                            </div>
                            <div className="contact-text">
                                <h3>Call Us</h3>
                                <p>+1 (555) 123-4567</p>
                            </div>
                        </div>
                        
                        <div className="contact-item">
                            <div className="contact-icon">
                                <img src={contactImages.email} alt="Email" />
                            </div>
                            <div className="contact-text">
                                <h3>Email Us</h3>
                                <p>support@fooddelivery.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-map">
                        <img src={contactImages.map} alt="Map Location" className="map-image" />
                    </div>
                </div>

                <div className="contact-form-section">
                    <div className="contact-form-container">
                        <h2>Send Us a Message</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="John Doe"
                                    />
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="johndoe@example.com"
                                    />
                                </div>
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number (Optional)</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="(555) 123-4567"
                                    />
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        placeholder="How can we help you?"
                                    />
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    placeholder="Your message here..."
                                    rows="5"
                                />
                            </div>

                            <button 
                                type="submit" 
                                disabled={status === 'sending'}
                                className={status === 'sent' ? 'success' : ''}
                            >
                                {status === 'sending' ? 'Sending...' : 
                                 status === 'sent' ? 'Message Sent!' : 
                                 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;