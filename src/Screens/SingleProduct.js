import React from 'react'
import './SingleProduct.css';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar'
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
                            <img src="./1.png" alt="" />
                            <img src="./2.png" alt="" />
                            <img src="./3.png" alt="" />
                            <img src="./4.png" alt="" />
                        </div>
                        <div className="main-image">
                            <img src="./5.png" alt="" />
                        </div>
                    </div>
                    <div className="cart-data">
                        <h1>Asgard Sofa</h1>
                        <p>Rs 25000.00/</p>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae pariatur aut dolorem vitae sunt nisi quae? Odio, fugit ut! Tempora atque aut et rem numquam quam corporis perferendis incidunt. Ratione eaque vel incidunt quaerat quisquam pariatur, atque laboriosam error libero dolor voluptate explicabo minus, numquam quod architecto hic corporis omnis.</p>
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
                            <button className='add-btn'>Add to Cart</button>
                            <button className='compare-btn'>+compare</button>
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