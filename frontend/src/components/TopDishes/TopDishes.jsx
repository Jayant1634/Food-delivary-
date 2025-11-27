import React, { useState } from 'react'
import './TopDishes.css'
import { food_list, assets } from '../../assets/assets'
import { useCart } from '../../context/CartContext'

const TopDishes = () => {
  const [hoveredDish, setHoveredDish] = useState(null);
  const { addToCart } = useCart();
  const topDishes = food_list.slice(0, 4);

  const handleAddToCart = (e, dish) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(dish);
  };

  return (
    <section className="top-dishes">
      <h2>Top dishes near you</h2>
      <div className="dishes-grid">
        {topDishes.map((dish) => (
          <div 
            key={dish._id}
            className="dish-card"
            onMouseEnter={() => setHoveredDish(dish._id)}
            onMouseLeave={() => setHoveredDish(null)}
          >
            <div className="dish-image">
              <img src={dish.image} alt={dish.name} />
              {hoveredDish === dish._id && (
                <div className="dish-overlay">
                  <button 
                    className="add-to-cart"
                    onClick={(e) => handleAddToCart(e, dish)}
                  >
                    <img src={assets.add_icon_white} alt="Add to cart" />
                  </button>
                </div>
              )}
            </div>
            <div className="dish-info">
              <h3>{dish.name}</h3>
              <p className="dish-description">{dish.description}</p>
              <p className="dish-price">${dish.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TopDishes