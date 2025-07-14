import React, { useContext, useState } from 'react';
import Layout from '../Screens/Layout';
import './Product.css';
import { FaPlus, FaTrash, FaEye, FaSearch, FaEdit } from 'react-icons/fa';
import { ProductContext } from '../api/ProductContext';

function Product() {
  const { product, setProduct } = useContext(ProductContext);

  const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '', image: '' });
  const [editingProductId, setEditingProductId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  // Add or Update Product
  const handleAddOrUpdateProduct = () => {
    const { name, price, stock, image } = newProduct;
    if (!name || !price || !stock || !image) {
      alert('Please fill all fields!');
      return;
    }

    if (editingProductId !== null) {
      // Edit product
      const updated = product.map(p =>
        p.id === editingProductId ? { ...p, ...newProduct } : p
      );
      setProduct(updated);
    } else {
      // Add new product
      const newId = product?.length ? Math.max(...product.map(p => p.id)) + 1 : 1;
      setProduct([...product, { id: newId, ...newProduct }]);
    }

    // Reset form
    setNewProduct({ name: '', price: '', stock: '', image: '' });
    setEditingProductId(null);
    setShowForm(false);
  };

  // Handle delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProduct(product.filter(p => p.id !== id));
    }
  };

  // Handle edit (open form with existing data)
  const handleEdit = (item) => {
    setEditingProductId(item.id);
    setNewProduct({ name: item.name, price: item.price, stock: item.stock, image: item.image });
    setShowForm(true);
  };

  // Filter by search
  const filteredProducts = (product || []).filter(p =>
    p?.name?.toLowerCase()?.includes(searchTerm.toLowerCase())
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
          <button className="add-btn w-40 h-10 fl flex justify-center align-baseline" onClick={() => {
            setShowForm(true);
            setNewProduct({ name: '', price: '', stock: '', image: '' });
            setEditingProductId(null);
          }}>
            <FaPlus /> Add Product
          </button>
        </div>
      </div>

      {/* Add/Edit Product Form */}
      {showForm && (
        <div className="add-form-modal">
          <div className="add-form-content">
            <h3>{editingProductId !== null ? 'Edit Product' : 'Add New Product'}</h3>
            <input type="text" name="name" placeholder="Product Name" value={newProduct.name} onChange={handleInputChange} />
            <input type="text" name="price" placeholder="Price" value={newProduct.price} onChange={handleInputChange} />
            <input type="text" name="stock" placeholder="Stock Status" value={newProduct.stock} onChange={handleInputChange} />
            <input type="text" name="image" placeholder="Image URL" value={newProduct.image} onChange={handleInputChange} />
            <div className="form-actions">
              <button className="save-btn w-25" onClick={handleAddOrUpdateProduct}>
                {editingProductId !== null ? 'Update' : 'Save'}
              </button>
              <button className="cancel-btn w-25" onClick={() => {
                setShowForm(false);
                setNewProduct({ name: '', price: '', stock: '', image: '' });
                setEditingProductId(null);
              }}>
                Cancel
              </button>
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
                  <button className="action-btn edit" onClick={() => handleEdit(item)}><FaEdit /></button>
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
