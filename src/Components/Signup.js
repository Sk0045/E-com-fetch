import React, { useState } from 'react';
import './Signup.css';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

function Signup() {
  const [details, setDetails] = useState({
    name: "",
    email: "",
    password: "",
    comfirmpassword: ""
  });

  const handleChange = (field, value) => {
    setDetails({ ...details, [field]: value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    if (details.password !== details.comfirmpassword) {
      toast.error("Passwords do not match!");
      return;
    }

    const response = await fetch("https://ecom-api-chi.vercel.app/auth/register",{
      method:"POST",
      body:JSON.stringify(details)
    })
    const json = await response.json();
    // console.log(json);
    if(json.error) {
      toast.error(json.error)
      return ;
    }

    toast.success("Account created successfully!");
    // Proceed with API call or next steps
  };

  return (
    <div className="signup-page">
      <div className="signup-left">
        <img src="./backgroundImge1.png" alt="Signup Visual" />
      </div>

      <div className="signup-right">
        <form className="signup-form" onSubmit={handleSubmit}>
          <h2>Create Account 🛒</h2>
          <p className="subtitle">Join us and start shopping smarter!</p>

          <input type="text" placeholder="Full Name" required value={details.name} onChange={(e) => handleChange("name", e.target.value)} />
          <input type="email" placeholder="Email Address" required value={details.email} onChange={(e) => handleChange("email", e.target.value)} />
          <input type="password" placeholder="Password" required value={details.password} onChange={(e) => handleChange("password", e.target.value)} />
          <input type="password" placeholder="Confirm Password" required value={details.comfirmpassword} onChange={(e) => handleChange("comfirmpassword", e.target.value)} />

          <button type="submit">Sign Up</button>

          <div className="divider">OR</div>

          <div className="social-buttons">
            <button type="button" className="google-btn">
              <i className="fab fa-google"></i> Sign up with Google
            </button>
            <button type="button" className="facebook-btn">
              <i className="fab fa-facebook-f"></i> Sign up with Facebook
            </button>
          </div>

          <p className="login-link">
            Already have an account? <Link to='/login'>Log in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
