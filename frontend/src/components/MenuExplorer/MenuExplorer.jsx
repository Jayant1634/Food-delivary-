import React, { useState } from 'react'
import './MenuExplorer.css'
import { menu_list, food_list, assets } from '../../assets/assets'
import { useCart } from '../../context/CartContext'

const MenuExplorer = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { addToCart } = useCart();

  const filteredDishes = selectedCategory 
    ? food_list.filter(dish => dish.category === selectedCategory)
    : [];

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
  };

  const handleAddToCart = (e, dish) => {
    e.stopPropagation();
    addToCart(dish);
  };

  return (
    <section className="menu-explorer">
      <h2>Explore our menu</h2>
      <p className="description">Choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.</p>
      
      <div className="category-grid">
        {menu_list.map((item, index) => (
          <div 
            key={index} 
            className={`category-card ${selectedCategory === item.menu_name ? 'active' : ''}`}
            onClick={() => handleCategoryClick(item.menu_name)}
          >
            <div className="category-image">
              <img src={item.menu_image} alt={item.menu_name} />
            </div>
            <h3>{item.menu_name}</h3>
          </div>
        ))}
      </div>

      {selectedCategory && (
        <div className="dishes-section">
          <h3>{selectedCategory} Dishes</h3>
          <div className="dishes-grid">
            {filteredDishes.map((dish) => (
              <div key={dish._id} className="dish-card">
                <div className="dish-image">
                  <img src={dish.image} alt={dish.name} />
                  <div className="dish-overlay">
                    <button 
                      className="add-to-cart"
                      onClick={(e) => handleAddToCart(e, dish)}
                    >
                      <img src={assets.add_icon_white} alt="Add to cart" />
                    </button>
                  </div>
                </div>
                <div className="dish-info">
                  <h3>{dish.name}</h3>
                  <p className="dish-description">{dish.description}</p>
                  <p className="dish-price">${dish.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default MenuExplorer