import React from 'react';
import './Shop.css';
import Footer from '../Components/Footer';
import Bar from '../Components/Bar';
import ImageNav from '../Components/ImageNav';
import Navbar from '../Components/Navbar';
function Shop() {
const products = [{
  src:'./image 1.png',
  name:'shoaib',
  description: 'ahshsjsjshkjsd',
  price:'Rs 25000/'

},
{
  src:'./image 1.png',
  name:'shoaib',
  description: 'ahshsjsjshkjsd',
  price:'Rs 25000/'

},
{
  src:'./image 1.png',
  name:'shoaib',
  description: 'ahshsjsjshkjsd',
  price:'Rs 25000/'

},
{
  src:'./image 1.png',
  name:'shoaib',
  description: 'ahshsjsjshkjsd',
  price:'Rs 25000/'

},
{
  src:'./image 1.png',
  name:'shoaib',
  description: 'ahshsjsjshkjsd',
  price:'Rs 25000/'

},
{
  src:'./image 1.png',
  name:'shoaib',
  description: 'ahshsjsjshkjsd',
  price:'Rs 25000/'

},
{
  src:'./image 1.png',
  name:'shoaib',
  description: 'ahshsjsjshkjsd',
  price:'Rs 25000/'

},{
  src:'./image 1.png',
  name:'shoaib',
  description: 'ahshsjsjshkjsd',
  price:'Rs 25000/'

},{
  src:'./image 1.png',
  name:'shoaib',
  description: 'ahshsjsjshkjsd',
  price:'Rs 25000/'

},{
  src:'./image 1.png',
  name:'shoaib',
  description: 'ahshsjsjshkjsd',
  price:'Rs 25000/'

}
]
  return (
    <>
    < Navbar />
      < ImageNav />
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
        <div className="btn">
          <button>1</button>
        <button>2</button>
        <button>3</button>
        <button className='next'>Next</button>
        </div>
        < Bar />
        < Footer />
      </>
      );
}

      export default Shop;