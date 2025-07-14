import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';
function Footer() {
  return (
    <footer>
      <div className="footer">
        <div className="header">
          <div>
            <h2>Funiro.</h2>
            <p className='m-[10px]'>400 University Drive Suite 200 Coral Gables, FL 33134 USA</p>
          </div>

          <div className="links">
            <h1>Links</h1>
            <p><Link to='/home'>Home</Link></p>
            <p><Link to='/about'>About</Link></p>
            <p><Link to='/shop'>Shop</Link></p>
            <p><Link to='/contact'>Contact</Link></p>
            
          </div>

          <div className="help">
            <h1>Help</h1>
            <p>Payment Option</p>
            <p>Return</p>
            <p>Privacy Policy</p>
          </div>

          <div className="newsletter">
            <h1>Newsletter</h1>
            <input type="email" placeholder="Enter your email address" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="sepreate2"></div>

      <div style={{ textAlign: 'center', padding: '10px 0', fontSize: '14px' }}>
        2025 Funiro. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
