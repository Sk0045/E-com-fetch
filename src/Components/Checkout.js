import React, { useContext } from 'react';
import './Checkout.css';
import Navbar from './Navbar';
import ImageNav from './ImageNav';
import Bar from './Bar';
import Footer from './Footer';
import { Link, useParams } from 'react-router';
import { ProductContext } from '../api/ProductContext';

function Checkout() {
  const {id} =useParams();
  console.log(id);
  const {product} = useContext(ProductContext);
  const filterProduct = product?.filter((item)=> item.id == id)[0];
  console.log(filterProduct);
  const handledetele = ()=>{
const cart = product.filter((item) => item.id !== id);
console(cart);
  }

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
            <div className="check-row" >
              <div className="check-product">
                <img src={filterProduct?.image} alt='' />
                <p>{filterProduct?.pri}</p>
              </div>
              <p>{filterProduct?.price}</p>
              <p className="value">{filterProduct?.quaanity}</p>
              <p className="sub">{filterProduct?.price}</p>
              <img className="icon1" src={filterProduct?.icon} alt="remove" onClick={()=>handledetele()}/>
            </div>
          
        </div>

        <div className="cart-Total">
          <h1>Cart Total</h1>
          <div className="total-row">
            <h5>Subtotal:</h5>
            <p>Rs : 25000.00</p>
          </div>
          <div className="total-row">
            <h5>Total:</h5>
            <p>Rs : 25000.00</p>
          </div>
          <div className="checkedbutton">
            <button className='w-32  text-center justify-center ml-14'><Link className='no-underline text-white'  to='/billingDetail'>Checkout</Link></button>
          </div>
        </div>
      </div>
      <Bar />
      <Footer />
    </>
  );
}

export default Checkout;
