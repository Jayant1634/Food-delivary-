import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='header'>
      <div className="header-contents">
        <h2>Order your<br/>favourite food here</h2>
        <p>Choose from a diverse menu featuring delicious and mouth watering dishes crafted with the finest ingredients and culinary expertise.</p>
        <Link to="/menu">
          <button>View Menu</button>
        </Link>
      </div>
    </div>
  )
}

export default Header