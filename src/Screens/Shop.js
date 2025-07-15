import React, { useContext } from 'react';
import './Shop.css';
import Footer from '../Components/Footer';
import Bar from '../Components/Bar';
import ImageNav from '../Components/ImageNav';
import Navbar from '../Components/Navbar';
import { ProductContext } from '../api/ProductContext';
import { useNavigate } from 'react-router';

function Shop() {
 const navigate = useNavigate()
  const { product } = useContext(ProductContext);
 const handleclick = (product)=>{
  // console.log(product);
  navigate(`/shop/buy/${product.id}`)
 }
  return (
    <>
      <Navbar />
      <ImageNav />

      <div className="information-card">
        {product && product.length > 0 ? (
          product.map((product) => (
            <div key={product.id} style={{cursor:"pointer"}} className="data-card bg-white shadow-lg rounded p-4" onClick={()=>handleclick(product)}>
              <img
                className="w-full h-48 object-cover rounded mb-3"
                src={product.image}
                alt={product.name}
              />
              <h3 className="text-lg font-semibold text-center">{product.name}</h3>
              <p className="text-sm text-gray-600 text-center">
                {product.description || 'No description available'}
              </p>
              <h5 className="mt-3 text-orange-500 text-center font-bold">{product.price}</h5>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 mt-10">No products found.</p>
        )}
      </div>

      {/* Pagination (Static for now) */}
      <div className="btn flex justify-center gap-2 mt-8">
        <button className="bg-blue-500 text-white px-4 py-2 rounded">1</button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">2</button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">3</button>
        <button className="bg-gray-700 text-white px-4 py-2 w-20 text-center rounded">Next</button>
      </div>

      <Bar />
      <Footer />
    </>
  );
}

export default Shop;
