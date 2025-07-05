import React from 'react';
import './Signup.css';
import { Link } from 'react-router-dom';

function Signup() {
  return (
    <div className="signup-page">
      <div className="signup-left">
        <img src="./backgroundImge1.png" alt="Signup Visual" />
      </div>

      <div className="signup-right">
        <form className="signup-form">
          <h2>Create Account 🛒</h2>
          <p className="subtitle">Join us and start shopping smarter!</p>

          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />
          <input type="password" placeholder="Confirm Password" required />

          <button type="submit">Sign Up</button>

          <div className="divider">OR</div>

          <div className="social-buttons">
            <button className="google-btn">
              <i className="fab fa-google"></i> Sign up with Google
            </button>
            <button className="facebook-btn">
              <i className="fab fa-facebook-f"></i> Sign up with Facebook
            </button>
          </div>

          <p className="login-link">
            Already have an account? <Link to = '/login'><a href="#">Log in</a></Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
