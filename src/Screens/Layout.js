import React from 'react';
import './Dashboard.css';
import {
  FaSearch,
  FaShoppingCart,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Layout = ({ children }) => {
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="aside">
        <div className="logo">
          <img className='h-8 mt-0 mb-4 flex ' src="./logo.png" alt="Logo" />
          <h3>Funiro</h3>
        </div>
        <ul className="nav-items">
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li><Link to="#">Orders</Link></li>
          <li><Link to="/product">Products</Link></li>
          <li><Link to="#">Customers</Link></li>
          <li><Link to="#">Settings</Link></li>
        </ul>
        <button className='w-40 rounded-lg flex justify-center bg-transparent  item-center hover:text-orange-400'><Link className='no-underline -ml-24 text-white hover:text-orange-300' to='/home'>Go To Back</Link></button>
      </aside>

      {/* Main Section */}
      <div className="main-section">
        {/* Topbar */}
        <div className="topbar">
          <div className="search-container">
            <FaSearch className="search-icon bg-transparent" />
            <input type="text" placeholder="Search..." />
          </div>
          <div className="top-actions">
            <button className="top-btn">
              <FaShoppingCart />
            </button>
            <div className="profile">
              <img src="./logo.png" alt="Profile" />
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="main-content">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
