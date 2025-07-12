import React from 'react';
import './Dashboard.css';
import {
  FaSearch,
  FaShoppingCart,
  FaBoxOpen,
  FaUsers,
  FaClipboardList,
} from 'react-icons/fa';
import { Link } from 'react-router';

function Dashboard() {
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="aside">
        <div className="logo">
          <img src="./logo.png" alt="Logo" />
          <h3>Funiro</h3>
        </div>
        <ul className="nav-items">
          <li>Dashboard</li>
          <li>Orders</li>
          <li><Link to = '/product'>Products</Link></li>
          <li>Customers</li>
          <li>Settings</li>
        </ul>
      </aside>

      {/* Main Section */}
      <div className="main-section">
        {/* Topbar */}
        <div className="topbar">
          <div className="search-container">
            <FaSearch className="search-icon" />
            <input type="text" placeholder="Search..." />
          </div>
          <div className="top-actions">
            <button className="top-btn">
              <FaShoppingCart />
            </button>
            <div className="profile">
              <img src="./profile.png" alt="Profile" />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <h2>Dashboard Overview</h2>

          {/* Stats Cards */}
          <div className="card-grid">
            <div className="card advanced">
              <FaClipboardList className="card-icon" />
              <div>
                <h3>152</h3>
                <p>Total Orders</p>
                <div className="progress"><div style={{ width: '70%' }} /></div>
              </div>
            </div>
            <div className="card advanced">
              <FaBoxOpen className="card-icon" />
              <div>
                <h3>87</h3>
                <p>Products</p>
                <div className="progress"><div style={{ width: '50%' }} /></div>
              </div>
            </div>
            <div className="card advanced">
              <FaUsers className="card-icon" />
              <div>
                <h3>39</h3>
                <p>Customers</p>
                <div className="progress"><div style={{ width: '90%' }} /></div>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="table-container">
            <h3>Recent Orders</h3>
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Product</th>
                  <th>Customer</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#ORD001</td>
                  <td>Chair</td>
                  <td>Alice</td>
                  <td><span className="status delivered">Delivered</span></td>
                  <td>July 7</td>
                </tr>
                <tr>
                  <td>#ORD002</td>
                  <td>Table</td>
                  <td>Bob</td>
                  <td><span className="status pending">Pending</span></td>
                  <td>July 6</td>
                </tr>
                
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
