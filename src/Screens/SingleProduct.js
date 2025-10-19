import React, { useContext } from 'react'
import './SingleProduct.css';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar'
import { Link, useParams } from 'react-router';
import { ProductContext } from '../api/ProductContext';
function SingleProduct() {
    const products = [{
        src: './image 1.png',
        name: 'shoaib',
        description: 'ahshsjsjshkjsd',
        price: 'Rs 25000/'
    },
    {
        src: './image 1.png',
        name: 'shoaib',
        description: 'ahshsjsjshkjsd',
        price: 'Rs 25000/'
    },
    {
        src: './image 1.png',
        name: 'shoaib',
        description: 'ahshsjsjshkjsd',
        price: 'Rs 25000/'
    },
    {
        src: './image 1.png',
        name: 'shoaib',
        description: 'ahshsjsjshkjsd',
        price: 'Rs 25000/'
    },
    {
        src: './image 1.png',
        name: 'shoaib',
        description: 'ahshsjsjshkjsd',
        price: 'Rs 25000/'
    },]
    const {id } = useParams();
    const {product} = useContext(ProductContext)
    
    const filterProduct = product?.filter((item)=>item.id == id)[0];
    return (
        <>
            < Navbar />
            <div className="container-fluid" style={{}}>

                <div className="section">
                    <pre>
                        <p>Home   Shop </p>
                    </pre>

                </div>
                <div className="cart">
                    <div className="cart-pic">
                        <div className="images-side">
                            <img src={filterProduct.image} alt="" />
                            <img src={filterProduct.image} alt="" />
                            <img src={filterProduct.image} alt="" />
                            <img src={filterProduct.image} alt="" />
                        </div>
                        <div className="main-image">
                            <img src={filterProduct.image} alt="" />
                        </div>
                    </div>
                    <div className="cart-data">
                        <h1>{filterProduct.name}</h1>
                        <p>{filterProduct.price}</p>
                        <p>{filterProduct.description}</p>
                        <h5>Size</h5>
                        <div className="buttons">
                            <button>S</button>
                            <button>L</button>
                            <button>XL</button>
                        </div>
                        <p>Color</p>
                        <div className="colors">
                            <div className='green'></div>
                            <div className='yellow'></div>
                            <div className='red'></div>
                        </div>
                        <div className="add-button">
                            <input type="number" value={1} />
                            <button className='w-32 bg-orange-500'><Link className='text-black no-underline' to={`/shop/buy/cartpage/${filterProduct.id}`} >Add to Cart</Link> </button>
                            <button className='w-32 bg-orange-500'>+compare</button>
                        </div>
                        <div className="seprated"></div>
                        <div className="carded-data">
                            <pre>
                                <div className="heading1">
                                    <p>SKLI          : SSOO1</p>
                                </div>
                                <div>
                                </div>
                                <div className="heading1">
                                    <p>Catagory     : Sofa</p>
                                </div>
                                <div className="heading1">
                                    <p>Tags          : Sofa,Chair,Home,Shop</p>
                                </div>
                                <div className="heading1">
                                    <p>Share         :

                                        <img src="./i1.png" alt="" />
                                        <img src="./i2.png" alt="" />
                                        <img src="./i3.png" alt="" />
                                    </p>
                                </div>
                            </pre>

                        </div>

                        <div className="seprated2"></div>
                    </div>
                </div>
            </div>
            <div className="description-data">
                <div className="heading-row" style={{ display: 'flex', justifyContent: 'center' }}>
                    <h5>Descripction</h5>
                    <h5>Addtional Information</h5>
                    <h5>Reviews[5]</h5>
                </div>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, eum odit incidunt sed perferendis doloribus accusamus dolore, voluptas voluptates repellendus exercitationem qui, rerum blanditiis soluta! Rerum eius dignissimos officia possimus beatae dolores quas, et vero aperiam culpa tempore dicta aut blanditiis? Sit dolores velit rem deleniti quam, sapiente eum dolor.
                </p>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repellat rerum, atque, ad aperiam modi eius aliquid ipsum doloremque consectetur deleniti totam natus delectus eaque? At eum cupiditate nisi, itaque quaerat tempora illo, fugiat sit animi odit unde minima nam? Soluta labore iure blanditiis incidunt aperiam in excepturi facilis hic culpa ex? Labore officiis eveniet deleniti mollitia sed, sunt, rem libero magnam fuga id, fugiat autem nesciunt nulla repellendus? Nemo quam voluptatibus tempore aliquam quis voluptates a tenetur est perferendis ipsa.</p>
                <img src="./image15.png" alt="" />
                <img src="./image15.png" alt="" />
            </div>
            <div className="produted-data">
                <div className="information-card">
                    {products.map((item, index) => {
                        return (
                            <div className="data-card">
                                <img src={item.src} alt="" />
                                <h3>{item.name}</h3>
                                <p>{item.description}</p>
                                <h5>{item.price}</h5>
                            </div>
                        )
                    })}
                </div>
                <div className="show-btn">
                    <button>Show More</button>
                </div>
            </div>
            < Footer />
        </>
    )
}

export default SingleProduct