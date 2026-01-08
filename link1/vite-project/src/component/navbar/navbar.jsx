 import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import { FaSearch } from "react-icons/fa";
function Navbar() {
  return (
    <div>
      <div className="nav">
      <h1>Shop.Co</h1>
        <div className="search">
          <input type="search" placeholder="Search here" />
          <p  className='here'>
          < FaSearch className="icon" />
          </p>
        </div>

        <ul className="nav-links">
          <li><Link to="/">Shop</Link></li>
          <li><Link to="/about">On Sale</Link></li>
          <li><Link to="/contact">New Arrivals</Link></li>
          <li><Link to="/service">Brands</Link></li>
        </ul>
      </div>
    </div>
  )
}

  

export default Navbar
