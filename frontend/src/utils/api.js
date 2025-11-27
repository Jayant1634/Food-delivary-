import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:4000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add a request interceptor to inject the auth token
api.interceptors.request.use(
    (config) => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user.token) {
            config.headers.Authorization = `Bearer ${user.token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle errors without automatic redirects
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Only handle token expiration for protected routes that require authentication
        // Don't redirect for public routes
        if (error.response?.status === 401 && 
            !error.config.url.includes('/food') && 
            !error.config.url.includes('/auth')) {
            
            localStorage.removeItem('user');
            // Allow handling the error in the component instead of automatic redirect
            return Promise.reject({
                ...error,
                isAuthError: true,
                message: 'Authentication expired. Please sign in again.'
            });
        }
        return Promise.reject(error);
    }
);

export default api;