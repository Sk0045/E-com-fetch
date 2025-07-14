import { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { BioData } from "../api/ContextAPi";
import axios from "axios";

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const {  loading } = useContext(BioData);
  const token = localStorage.getItem("token");
  console.log(token);

  if (token) {
    const fetchApi = async () => {
      const res = await axios.post("https://ecom-api-chi.vercel.app/auth/verify", { token: token })
      console.log(res.data)
      const json = res.data;
      if(json.error) {
        // return navigate("/login")
      }
    }
    fetchApi() 
  } else { 
    // localStorage.removeItem("token");
    navigate('/login')

  }
  const handlelogout = () =>{
    localStorage.removeItem("token");
    navigate("/login")
  }

  if (loading) return null;

  return token ? children : <Navigate to="/login" replace />;



};

export default ProtectedRoute;
