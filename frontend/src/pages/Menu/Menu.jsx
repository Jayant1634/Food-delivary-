import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { food_list, menu_list } from '../../assets/assets';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import './Menu.css';

const Menu = () => {
    const [loading] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const { addToCart, cartItems, loading: cartLoading } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [addedItems, setAddedItems] = useState({});

    // Filter foods based on selected category
    const filteredFoods = selectedCategory === 'all' 
        ? food_list 
        : food_list.filter(food => food.category === selectedCategory);

    // Function to get item quantity in cart
    const getItemQuantity = (foodId) => {
        if (!cartItems || cartItems.length === 0) return 0;
        
        const cartItem = cartItems.find(item => 
            item.food === foodId || item.food.toString() === foodId
        );
        
        return cartItem ? cartItem.quantity : 0;
    };

    const handleAddToCart = (food, event) => {
        event.preventDefault();
        event.stopPropagation();
        
        // Check if user is logged in before trying to add to cart
        if (!user) {
            navigate('/signin');
            return;
        }

        // Add to cart
        setAddedItems(prev => ({ ...prev, [food._id]: true }));
        addToCart(food);
        
        // Clear the added status after 1 second
        setTimeout(() => {
            setAddedItems(prev => ({ ...prev, [food._id]: false }));
        }, 1000);
    };

    const handleFoodClick = (food) => {
        // Show food details or expand card in future enhancement
        console.log('Food clicked:', food.name);
    };

    // Generate star rating display (4-5 stars for each item)
    const renderStarRating = () => {
        const rating = Math.floor(Math.random() * 2) + 4; // Random rating between 4-5
        return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="menu-container">
            <div className="menu-hero">
                <div className="menu-hero-content">
                    <h1>Sakshi Cafe Menu</h1>
                    <p>Explore our delicious offerings and flavors</p>
                </div>
            </div>

            <div className="menu-categories">
                <div 
                    className={`menu-category-item ${selectedCategory === 'all' ? 'active' : ''}`}
                    onClick={() => setSelectedCategory('all')}
                >
                    <div className="menu-category-icon all-items">
                        <i className="fas fa-utensils"></i>
                    </div>
                    <span>All Items</span>
                </div>
                {menu_list.map((menuItem, index) => (
                    <div 
                        key={index}
                        className={`menu-category-item ${selectedCategory === menuItem.menu_name ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(menuItem.menu_name)}
                    >
                        <img src={menuItem.menu_image} alt={menuItem.menu_name} />
                        <span>{menuItem.menu_name}</span>
                    </div>
                ))}
            </div>

            <div className="menu-content">
                <h2>{selectedCategory === 'all' ? 'All Menu Items' : selectedCategory}</h2>
                
                <div className="food-grid">
                    {filteredFoods.map(food => {
                        const quantity = getItemQuantity(food._id);
                        
                        return (
                            <div 
                                key={food._id} 
                                className="food-card"
                                onClick={() => handleFoodClick(food)}
                            >
                                <div className="food-image">
                                    <img src={food.image} alt={food.name} />
                                    <div className="food-rating">
                                        <span className="star-rating">{renderStarRating()}</span>
                                    </div>
                                    {quantity > 0 && (
                                        <div className="cart-quantity">
                                            {quantity}
                                        </div>
                                    )}
                                </div>
                                <div className="food-details">
                                    <h3>{food.name}</h3>
                                    <p>{food.description}</p>
                                    <div className="food-card-footer">
                                        <span className="food-price">${food.price.toFixed(2)}</span>
                                        <button 
                                            className={`add-cart-btn ${addedItems[food._id] ? 'added' : ''}`}
                                            onClick={(e) => handleAddToCart(food, e)}
                                            disabled={cartLoading}
                                        >
                                            {addedItems[food._id] ? (
                                                <>
                                                    <i className="fas fa-check"></i>
                                                    Added
                                                </>
                                            ) : (
                                                <>
                                                    <i className="fas fa-plus"></i>
                                                    Add{quantity > 0 ? ' More' : ''}
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                
                {filteredFoods.length === 0 && (
                    <div className="no-items">
                        <p>No items found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Menu;