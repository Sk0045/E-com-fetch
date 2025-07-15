import React, { useContext } from 'react';
import './Checkout.css';
import Navbar from './Navbar';
import ImageNav from './ImageNav';
import Bar from './Bar';
import Footer from './Footer';
import { ProductContext } from '../api/ProductContext';

function Checkout() {
  const { cart, removeFromCart } = useContext(ProductContext);

  const getTotal = () =>
    cart.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);

  return (
    <>
      <Navbar />
      <ImageNav />
      <div className="checkout">
        <div className="check-nav">
          <h3>Product</h3>
          <h3>Price</h3>
          <h3>Quantity</h3>
          <h3>Subtotal</h3>
        </div>

        <div className="check-data">
          {cart.map((item) => (
            <div className="check-row" key={item.id}>
              <div className="check-product">
                <img src={item.image} alt={item.name} />
                <p>{item.name}</p>
              </div>
              <p>Rs {item.price}</p>
              <p className="value">{item.quantity || 1}</p>
              <p className="sub">Rs {item.price * (item.quantity || 1)}</p>
              <img
                className="icon1"
                src="/delete-icon.png"
                alt="remove"
                onClick={() => removeFromCart(item.id)}
                style={{ cursor: 'pointer' }}
              />
            </div>
          ))}
        </div>

        <div className="cart-Total">
          <h1>Cart Total</h1>
          <div className="total-row">
            <h5>Subtotal:</h5>
            <p>Rs {getTotal()}</p>
          </div>
          <div className="total-row">
            <h5>Total:</h5>
            <p>Rs {getTotal()}</p>
          </div>
          <div className="checkedbutton">
            <button className="w-32 text-center justify-center ml-14">
              Checkout
            </button>
          </div>
        </div>
      </div>
      <Bar />
      <Footer />
    </>
  );
}

export default Checkout;
