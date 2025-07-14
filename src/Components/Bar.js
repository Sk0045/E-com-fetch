import React from 'react';
import './Bar.css';

function Bar() {
  return (
    <div className="bar ">
      <div className="bar-item">
        <div className="bar-text">
          <h1>High Quality</h1>
          <p>Crafted from top material</p>
        </div>
        <img src="./trophy.svg" alt="High Quality" />
      </div>

      <div className="bar-item">
        <div className="bar-text">
          <h1>Warranty Protection</h1>
          <p>Over 2 years</p>
        </div>
        <img src="./check-circle.svg" alt="Warranty Protection" />
      </div>

      <div className="bar-item">
        <div className="bar-text">
          <h1>Free Shipping</h1>
          <p>Order over $150</p>
        </div>
        <img src="./bag-heart-fill.svg" alt="Free Shipping" />
      </div>

      <div className="bar-item">
        <div className="bar-text">
          <h1>24 / 7 Support</h1>
          <p>Dedicated support</p>
        </div>
        <img src="./support.png" alt="Support" />
      </div>
    </div>
  );
}

export default Bar;
