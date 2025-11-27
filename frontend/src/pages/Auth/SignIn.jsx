import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import './Auth.css';

const SignIn = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const result = await login(email, password);
            if (result.success) {
                navigate('/');
            } else {
                setError(result.message || 'Invalid email or password');
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const continueAsGuest = () => {
        navigate('/');
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="auth-container">
            <div className="auth-flex-container">
                <div className="auth-image-container signin">
                    <div className="auth-image-text">
                        <h3>Welcome to Sakshi Cafe</h3>
                        <p>Order delicious food and get it delivered to your doorstep</p>
                    </div>
                </div>
                <div className="auth-box">
                    <div className="auth-logo">
                        <img src="https://img.icons8.com/fluency/96/restaurant.png" alt="Sakshi Cafe Logo" />
                        <h2>Sign In to Sakshi Cafe</h2>
                    </div>
                    <p className="auth-subtitle">Enter your details to access your account</p>
                    
                    {error && <div className="auth-error">{error}</div>}
                    
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="Enter your email"
                            />
                            <span className="icon">
                                <i className="fas fa-envelope"></i>
                            </span>
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="Enter your password"
                            />
                            <span className="icon">
                                <i className="fas fa-lock"></i>
                            </span>
                        </div>
                        <button type="submit" className="auth-btn" disabled={loading}>
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>
                    
                    <div className="auth-divider">OR</div>
                    
                    <button onClick={continueAsGuest} className="guest-button">
                        <i className="fas fa-user"></i> Continue as Guest
                    </button>
                    
                    <p className="auth-redirect">
                        Don't have an account? <Link to="/signup">Create Account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignIn;