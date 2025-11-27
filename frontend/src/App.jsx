import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner';
import AdminRoute from './components/AdminRoute/AdminRoute';
import SellerRoute from './components/SellerRoute/SellerRoute';
import SignIn from './pages/Auth/SignIn';
import SignUp from './pages/Auth/SignUp';
import Home from './pages/Home/Home';
import Menu from './pages/Menu/Menu';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import OrderHistory from './pages/Order/OrderHistory';
import MobileApp from './pages/MobileApp/MobileApp';
import Contact from './pages/Contact/Contact';
import AdminDashboard from './pages/Admin/AdminDashboard';
import SellerDashboard from './pages/Seller/SellerDashboard';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    
    if (loading) {
        return <LoadingSpinner />;
    }
    
    if (!user) {
        return <Navigate to="/signin" />;
    }
    
    return children;
};

const App = () => {
    return (
        <ErrorBoundary>
            <AuthProvider>
                <CartProvider>
                    <div className="app">
                        <Navbar />
                        <main>
                            <Routes>
                                <Route path="/signin" element={<SignIn />} />
                                <Route path="/signup" element={<SignUp />} />
                                
                                {/* Public Routes */}
                                <Route path="/" element={<Home />} />
                                <Route path="/menu" element={<Menu />} />
                                <Route path="/mobile-app" element={<MobileApp />} />
                                <Route path="/contact" element={<Contact />} />
                                
                                {/* Protected Routes */}
                                <Route path="/cart" element={
                                    <ProtectedRoute>
                                        <Cart />
                                    </ProtectedRoute>
                                } />
                                <Route path="/order" element={
                                    <ProtectedRoute>
                                        <PlaceOrder />
                                    </ProtectedRoute>
                                } />
                                <Route path="/profile" element={
                                    <ProtectedRoute>
                                        <div style={{marginTop: '100px', textAlign: 'center'}}>
                                            <h2>User Profile</h2>
                                            <p>Coming soon...</p>
                                        </div>
                                    </ProtectedRoute>
                                } />
                                <Route path="/orders" element={
                                    <ProtectedRoute>
                                        <OrderHistory />
                                    </ProtectedRoute>
                                } />

                                {/* Seller Routes */}
                                <Route path="/seller" element={
                                    <SellerRoute>
                                        <SellerDashboard />
                                    </SellerRoute>
                                } />
                                <Route path="/seller/*" element={
                                    <SellerRoute>
                                        <SellerDashboard />
                                    </SellerRoute>
                                } />

                                {/* Admin Routes */}
                                <Route path="/admin" element={
                                    <AdminRoute>
                                        <AdminDashboard />
                                    </AdminRoute>
                                } />
                                <Route path="/admin/*" element={
                                    <AdminRoute>
                                        <AdminDashboard />
                                    </AdminRoute>
                                } />
                            </Routes>
                        </main>
                        <Footer />
                    </div>
                </CartProvider>
            </AuthProvider>
        </ErrorBoundary>
    );
};

export default App;
