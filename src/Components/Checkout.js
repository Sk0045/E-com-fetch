import React from 'react'
import './Checkout.css';
import Navbar from './Navbar';
import ImageNav from './ImageNav';
import Bar from './Bar';
import Footer from './Footer';
function Checkout() {
  const check = [{
    src: "./image17.png",
    pro: 'Asgard Sofa',
    pri: 'Rs : 25000.00/',
    qua: '10',
    total: 'Rs : 25000.00/',
    icon: "./i8.png"
  }

  ]
  return (
    <>
    < Navbar />
    < ImageNav />
      <div className="checkout">
        <div className="check-nav">
          <h3>Products</h3>
          <h3>Price</h3>
          <h3>Quantity</h3>
          <h3>Subtotal</h3>
        </div>
        <div className="cart-Total">
          <h1>Cart Total</h1>
          <h5>SubTotal</h5>
          <p>Rs : 25000.00</p>
          <h5>Total</h5>
          <p>Rs : 25000.00</p>
          <div className="checkedbutton">
            <button>Checkout</button>
          </div>
        </div>
      </div>
      <div className="check-data">
        {check.map((item , index) => {
          return (
            <>
        <img src={item.src} alt="" />
        <p>{item.pro}</p>
        <p>
          {item.pri}
        </p>
        <p className='vaule'>{item.qua}</p>
        <p className='sub'>{item.total}</p>
        <img className='icon1' src={item.icon} alt="" />
          </>
          )

        })}
        </div>
      < Bar />
      < Footer />
    </>
  )
}

export default Checkout;