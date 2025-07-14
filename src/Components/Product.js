import React, { useState } from 'react';
import Layout from '../Screens/Layout';
import './Product.css';
import { FaPlus, FaTrash, FaEye, FaSearch } from 'react-icons/fa';

const initialProducts = [
  {
    id: 1,
    name: 'iPhone 15',
    price: '$999',
    stock: 'Available',
    image: 'https://via.placeholder.com/50'
  },
  {
    id: 2,
    name: 'MacBook Pro',
    price: '$1999',
    stock: 'Out of Stock',
    image: 'https://via.placeholder.com/50'
  },
  {
    id: 3,
    name: 'AirPods Max',
    price: '$549',
    stock: 'Available',
    image: 'https://via.placeholder.com/50'
  }
];

function Product() {
  const [products, setProducts] = useState(initialProducts);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '', image: '' });
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter(product => product.id !== id));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = () => {
    const { name, price, stock, image } = newProduct;
    if (!name || !price || !stock || !image) {
      alert('Please fill all fields!');
      return;
    }

    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    setProducts([...products, { id: newId, ...newProduct }]);
    setNewProduct({ name: '', price: '', stock: '', image: '' });
    setShowForm(false);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="product-header">
        <h2>Product Management</h2>
        <div className="product-actions">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="add-btn w-40 h-10 fl flex justify-center align-baseline" onClick={() => setShowForm(true)}>
            <FaPlus /> Add Product
          </button>
        </div>
      </div>

      {/* Add Product Form (Modal Style) */}
      {showForm && (
        <div className="add-form-modal">
          <div className="add-form-content">
            <h3>Add New Product</h3>
            <input type="text" name="name" placeholder="Product Name" value={newProduct.name} onChange={handleInputChange} />
            <input type="text" name="price" placeholder="Price" value={newProduct.price} onChange={handleInputChange} />
            <input type="text" name="stock" placeholder="Stock Status" value={newProduct.stock} onChange={handleInputChange} />
            <input type="text" name="image" placeholder="Image URL" value={newProduct.image} onChange={handleInputChange} />
            <div className="form-actions">
              <button className="save-btn w-25" onClick={handleAddProduct}>Save</button>
              <button className="cancel-btn w-25" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Product Table */}
      <div className="product-table-container">
        <table className="product-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Product Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td><img className="product-image" src={item.image} alt={item.name} /></td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>
                  <span className={`stock-badge ${item.stock === 'Available' ? 'available' : 'out'}`}>
                    {item.stock}
                  </span>
                </td>
                <td>
                  <button className="action-btn view"><FaEye /></button>
                  <button className="action-btn delete" onClick={() => handleDelete(item.id)}><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default Product;
