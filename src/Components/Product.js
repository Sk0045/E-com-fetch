import React, { useState } from 'react';
import './Product.css';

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
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    stock: '',
    image: ''
  });
  const [showForm, setShowForm] = useState(false);

  const handleDelete = (id) => {
    setProducts(products.filter(product => product.id !== id));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.stock || !newProduct.image) {
      alert('Please fill all fields!');
      return;
    }

    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    setProducts([...products, { id: newId, ...newProduct }]);
    setNewProduct({ name: '', price: '', stock: '', image: '' });
    setShowForm(false);
  };

  return (
    <div className="product-table-container">
      <div className="top-bar">
        <h2>Product List</h2>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Product'}
        </button>
      </div>

      {showForm && (
        <div className="add-form">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={handleInputChange}
          />
          <input
            type="text"
            name="price"
            placeholder="Price"
            value={newProduct.price}
            onChange={handleInputChange}
          />
          <input
            type="text"
            name="stock"
            placeholder="Stock Status"
            value={newProduct.stock}
            onChange={handleInputChange}
          />
          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={newProduct.image}
            onChange={handleInputChange}
          />
          <button className="save-btn" onClick={handleAddProduct}>Save</button>
        </div>
      )}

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
          {products.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td><img className="product-image" src={item.image} alt={item.name} /></td>
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>{item.stock}</td>
              <td>
                <button className="action-btn view-btn">View</button>
                <button className="action-btn delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Product;
