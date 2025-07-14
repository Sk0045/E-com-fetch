import React, { useState, useContext } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
import { BioData } from '../api/ContextAPi'; // adjust path if needed

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const { user, setUser } = useContext(BioData);

  const handleLogout = () => {
    localStorage.removeItem("User");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <nav>
      <div className="logo-name">
        <div className="logo">
          <img className='h-10 mt-4' src="./logo.png" alt="Logo" />
        </div>
        <h3 className='text-xl'>Furniro</h3>
      </div>

      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span>&#9776;</span>
      </div>

      <div className={`list ${menuOpen ? 'open' : ''}`}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </div>

      <div className="icons">
        <img src="/person-exclamation.svg" alt="Profile" />
        <img
          src="/search.svg"
          alt="Search"
          onClick={() => setShowSearch(!showSearch)}
          className="search-icon flex -ml-12 w-10 "
        />
        <img className='' src="/heart.svg" alt="Wishlist" />
        <img src="/cart.svg" alt="Cart" />

        {user ? (
          <>
            <span className="user-name">Welcome, {user.name}</span>
            <button
              style={{ width: "100%" }}
              onClick={handleLogout}
              className="btn btn-sm btn-outline-danger"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">
            <button
              style={{ width: "100%" }}
              className="btn btn-sm btn-outline-warning"
            >
              Login
            </button>
          </Link>
        )}
      </div>

      {showSearch && (
        <input
          type="text"
          className="search-input"
          placeholder="Search here..."
        />
      )}
    </nav>
  );
}

export default Navbar;
