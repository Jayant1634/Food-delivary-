import React from 'react';
import './ProfileIcon.css';

/**
 * ProfileIcon - A component that displays a user's initials in a styled circle
 * 
 * @param {Object} props
 * @param {string} props.name - The full name of the user
 * @param {string} props.role - The user's role (buyer, seller, admin)
 * @param {string} props.className - Additional CSS classes
 * @param {number} props.size - Size of the avatar in px (default: 40)
 */
const ProfileIcon = ({ name, role, className = '', size = 40 }) => {
    // Extract initials from name
    const getInitials = (fullName) => {
        if (!fullName) return '?';
        return fullName
            .split(' ')
            .map(name => name[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    };

    // Get background color based on role
    const getColorByRole = (role) => {
        switch (role) {
            case 'admin':
                return '#4a148c'; // Deep purple for admin
            case 'seller':
                return '#1565c0'; // Blue for seller
            case 'buyer':
            default:
                return '#ff6b35'; // Orange for buyer
        }
    };

    const initials = getInitials(name);
    const backgroundColor = getColorByRole(role);
    
    return (
        <div 
            className={`profile-icon ${className}`} 
            style={{ 
                backgroundColor,
                width: `${size}px`,
                height: `${size}px`,
                fontSize: `${size * 0.4}px`,
                lineHeight: `${size}px`
            }}
            title={name}
        >
            {initials}
        </div>
    );
};

export default ProfileIcon; 