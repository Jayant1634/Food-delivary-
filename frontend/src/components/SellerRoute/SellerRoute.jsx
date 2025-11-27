import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';

const SellerRoute = ({ children }) => {
    const { user, loading, isSeller } = useAuth();

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!user || !isSeller()) {
        return <Navigate to="/" />;
    }

    return children;
};

export default SellerRoute; 