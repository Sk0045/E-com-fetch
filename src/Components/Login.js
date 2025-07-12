import React, { useContext, useState } from 'react';
import './Login.css';
import { Link, Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { BioData } from '../api/ContextAPi';

function Login() {
  const { user, setUser, token, setToken } = useContext(BioData);
  const [ loading, setLoading] = useState(false)
  const [LogDetail, setLogDetail] = useState({
    email: "",
    password: ""
  });

  const [redirect, setRedirect] = useState(false); 

  const handleDetails = (field, value) => {
    setLogDetail({ ...LogDetail, [field]: value });
  };

  const handleLogin = async () => {
    const response = await fetch("https://ecom-api-chi.vercel.app/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" }, 
      body: JSON.stringify(LogDetail),
     
    });

    const json = await response.json();
    setLoading(true);
    console.log(json);

    if (json.error) {
      toast.error(json.error);
      setLoading(false);
      return;
    }

    localStorage.setItem("token", JSON.stringify(json.token));
    localStorage.setItem("User", JSON.stringify(json.user));
    setUser(json.user);
    setToken(json.token);
    setRedirect(true); // 🔁 Trigger redirect
  };

  // ✅ If login success, redirect to /home
  if (redirect) {
    return <Navigate to="/home" replace />;
  }

  return (
    <div className="login-page">
      <div className="login-left">
        <img src="./backgroundImge1.png" alt="Login Visual" />
      </div>

      <div className="login-right">
        <form className="login-form">
          <h2>Welcome Back 👋</h2>
          <p className="subtitle">Login to continue shopping</p>

          <input
            type="text"
            placeholder="Email address"
            required
            value={LogDetail.email}
            onChange={(e) => handleDetails("email", e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={LogDetail.password}
            onChange={(e) => handleDetails("password", e.target.value)}
          />

          <button onClick={handleLogin} type="button">{loading ? "Logging in..." : "Login"}</button>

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
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
