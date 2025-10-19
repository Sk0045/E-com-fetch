import React, { useContext, useState } from 'react';
import './CartPage.css';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link, useParams } from 'react-router';
import { ProductContext } from '../api/ProductContext';

function AddToCart() {
    const { id } = useParams();
    // console.log(id)
    
    const { product } = useContext(ProductContext);

    const filterproduct = product?.filter((item) => item.id == id)[0];
    console.log(filterproduct,id)
    
    const cartItems = useState('');
    const getTotal = () =>
        cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    console.log(filterproduct)
    // if(!filterproduct){
    //     window.alert('Products are not available!');
    // }
    return (
        <>
            <Navbar />
            <div className="cart-container">
                <h1>Your Shopping Cart</h1>
                <div className="cart-grid">
                    {/* {cartItems.map((item) => ( */}
                        <div className="cart-item">
                            <img src={filterproduct?.image} alt='' />
                            <div className="cart-details">
                                <h2>{filterproduct?.name}</h2>
                                <p>Price: Rs {filterproduct?.price}/-</p>
                                <label>
                                    Quantity:
                                    <input
                                        type="number"
                                        min=""
                                        value={filterproduct?.quantity}
                                        readOnly
                                    />
                                </label>
                            </div>
                            <div className="item-total">
                                Rs {filterproduct?.price }/-
                            </div>
                        </div>
                </div>
                <div className="checkout-section">
                    <h2>Total: Rs {getTotal()}/-</h2>
                    <button className="bg-green-500 w-52 hover:bg-green-400 "><Link className='text-black no-underline' to={`/shop/buy/checkout/${filterproduct.id}`}>Proceed to Checkout</Link></button>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default AddToCart;
