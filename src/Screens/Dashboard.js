import React from 'react';
import Layout from './Layout';
import {
  FaClipboardList,
  FaBoxOpen,
  FaUsers,
} from 'react-icons/fa';

function Dashboard() {
  return (
    <Layout>
      <h2>Dashboard Overview</h2>

      {/* 📊 Stats Cards */}
      <div className="card-grid ">
        <div className="card advanced  bg-orange-600 text-white">
          <FaClipboardList className="card-icon text-white " />
          <div>
            <h3 className='text-white'>152</h3>
            <p>Total Orders</p>
            <div className="progress"><div style={{ width: '70%' }} /></div>
          </div>
        </div>
        <div className="card advanced text-white">
          <FaBoxOpen className="card-icon text-white" />
          <div>
            <h3>87</h3>
            <p>Products</p>
            <div className="progress"><div style={{ width: '50%' }} /></div>
          </div>
        </div>
        <div className="card advanced text-white">
          <FaUsers className="card-icon text-white" />
          <div>
            <h3>39</h3>
            <p>Customers</p>
            <div className="progress"><div style={{ width: '90%' }} /></div>
          </div>
        </div>
      </div>

      {/* 📋 Recent Orders Table */}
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
    </Layout>
  );
}

export default Dashboard;
