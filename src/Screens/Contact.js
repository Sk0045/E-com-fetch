import React from 'react'
import './Contact.css';
import Navbar from '../Components/Navbar';
import ImageNav from '../Components/ImageNav';
import Bar from '../Components/Bar';
import Footer from '../Components/Footer';
function Contact() {
    return (
        <>
        < Navbar/>
        < ImageNav />
            <div className="contact-us">
                <h1>Get In Touch With Us </h1>
                <div className="para5">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur sit dignissimos cupiditate eos, ad incidunt soluta vitae, minima similique iure totam doloribus id ullam? Consequuntur facere voluptate dolorum omnis maxime?</p>
                </div>
                <div className="address-add">
                    <div className="aside1">
                        <div className="add1">
                            <img src="./18.png" alt="" style={{ background: 'transparent' }} />
                            <h2>Address</h2>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod sunt vero doloribus.</p>
                        <div className="add1">
                            <img src="./19.png" alt="" style={{ backgroundColor: 'transparent' }} />
                            <h2>Phone</h2>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod sunt vero doloribus.</p>
                        <div className="add1">
                            <img src="./20.png" alt="" style={{ background: 'transparent' }} />
                            <h2>Working Time</h2>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod sunt vero doloribus.</p>
                    </div>
                    <div className="aside2">
                        <label htmlFor="">Your Name</label>
                        <input type="text" placeholder='Enter Tour Name' />
                        <label htmlFor="">Email Address</label>
                        <input type="email" placeholder='Enter Email Address'/>
                        <label htmlFor="">Subject</label>
                        <textarea rows={3} name="" id="" placeholder='This is an optional'></textarea>
                        <label htmlFor="">Message </label>
                        <textarea rows={4} name="" id="" placeholder='Enter a Message'></textarea>
                        <button className='sub'>Submit</button>
                    </div>
                </div>
            </div>
            < Bar />
            < Footer />
        </>
    )
}

export default Contact;