import React from 'react';
import './Login.css';
import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="login-page">
      <div className="login-left">
        <img src="./backgroundImge1.png" alt="Login Visual" />
      </div>

      <div className="login-right">
        <form className="login-form">
          <h2>Welcome Back 👋</h2>
          <p className="subtitle">Login to continue shopping</p>

          <input type="text" placeholder="Email address" required />
          <input type="password" placeholder="Password" required />

          <button type="submit">Login</button>

          <div className="divider">OR</div>

          <div className="social-buttons">
            <button className="google-btn">
              <i className="fab fa-google"></i> Continue with Google
            </button>
            <button className="facebook-btn">
              <i className="fab fa-facebook-f"></i> Continue with Facebook
            </button>
          </div>

          <p className="signup-link">
            Don't have an account? <Link to= '/signup'><a href="#">Sign up</a></Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
