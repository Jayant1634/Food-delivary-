import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';

const AdminRoute = ({ children }) => {
    const { user, loading, isAdmin } = useAuth();

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!user || !isAdmin()) {
        return <Navigate to="/" />;
    }

    return children;
};

export default AdminRoute;