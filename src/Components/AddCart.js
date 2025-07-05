import React, { useState } from 'react';
import './AddCart.css'

function AddCart() {
  const cart = [
    {
      src: './image16.png',
      name: 'Asgard Sofe',
      price: 'Rs 250000.00/',
      crose: './i6.png'
    },
    {
      src: './image16.png',
      name: 'Asgard Sofe',
      price: 'Rs 250000.00/',
      crose: './i6.png'
    }
  ]

  return (
    <>
      <div className="cart-add">
        <div className="cart-add-heading">
          <h1>Shopping Cart</h1>
          <img src="./i5.png" alt="" />
        </div>
        <hr />
        <div className="cart-img-data">
          {cart.map((item, index) => {
            return (
              <div className="image-cart">
                <img src={item.src} alt="" />
                <h5>{item.name}</h5>
                <p>1 * {item.price} </p>
                <img src={item.crose} alt="" />
              </div>

            );
          })}
          <div className="subtotal">
            <h4>SubTotal</h4>
            <p> Rs 520000.00/</p>
          </div>
          <hr />
          <div className="buttons-cart">
            <button>Cart</button>
            <button>Checkout</button>
            <button>Camparison</button>
          </div>
        </div>


      </div>
    </>
  );
}

export default AddCart;