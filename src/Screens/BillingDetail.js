import React from 'react'
import './BillingDetail.css';
import Navbar from '../Components/Navbar';
import ImageNav from '../Components/ImageNav';
import Footer from '../Components/Footer';
import Bar from '../Components/Bar';
function BillingDetail() {
  return (
    <>
    < Navbar />
    < ImageNav />
    <div className="billing-data">
      <div className="customer">
        <h1>Billing Details</h1>
        <div className="first">
          <label htmlFor="">First Name</label>
          <label htmlFor="">Last Name</label>
        </div>
        <input type="text" name="" id="first" placeholder='Enter First Name' />
        <input type="text" name="" id="first" placeholder='Enter Last Name' />
        <label htmlFor="">Company Name(optional)</label>
        <input type="text" name="" id="" placeholder='Enter Company Name' />
        <label htmlFor="">Country \ Region</label>
        <input type="text" name="" id="" placeholder='Enter Country \ Region Name' />
        <label htmlFor="">Street Address</label>
        <input type="text" name="" id="" placeholder='Enter Street Address Name' />
        <label htmlFor="">Town \ City</label>
        <input type="text" name="" id="" placeholder='Enter Town \ City Name' />
        <label htmlFor="">Province</label>
        <input type="text" name="" id="" placeholder='Enter Province Name' />
        <label htmlFor="">Zip Code</label>
        <input type="number" name="" id="" placeholder='Enter Code ' />
        <label htmlFor="">Phone</label>
        <input type="number" name="" id="" placeholder='Enter Phone Number' />
        <label htmlFor="">Email address</label>
        <input type="email" name="" id="" placeholder='Enter Email Address' />
        <input type="email" name="" id="info" placeholder='Enter Additional Information' />
      </div>
      <div className="place-order">
        <div className="heading-pro">
          <h4>Product</h4>
          <h4>Subtotal</h4>
        </div>
        <div className="para">
          <p>Asgard Sofa * 1</p>
          <p> Rs 25000.00/</p>
        </div>
        <div className="para1">
          <p>SubTotal</p>
          <p> Rs 25000.00/</p>
        </div>
        <div className="total-head">
          <h6>Total</h6>
          <p className='total'> Rs 25000.00/</p>
        </div>
        <hr />
        <div className="bank-tan">    
        <input className='' type="radio" name="radio" id="" />
        <label className='bank' htmlFor="">Direct Bank Transfer</label>
        </div>
        <p className='para3'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sit ut repellendus, accusamus possimus ex porro animi unde amet doloribus rem culpa veritatis labore est suscipit accusantium officia. Architecto, cum laudantium.</p>
        <input className='' type="radio" name="radio" id="" />
        <label className='bank' htmlFor="">Direct Bank Transfer</label>
        <input className='' type="radio" name="radio" id="" />
        <label className='bank' htmlFor="">Cash on Delivery</label>
        <p className='para3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus nobis officiis, nisi incidunt nesciunt sed minima deleniti. <strong>Privacy Policy</strong></p>
        <button className='bg-green-500 w-40 flex items-center justify-center hover:bg-blue-700 hover:text-white'>Place Order</button>
      </div>
    </div>
    < Bar />
    < Footer />
    </>
  )
}

export default BillingDetail