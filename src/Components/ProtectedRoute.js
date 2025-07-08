import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { BioData } from "../api/ContextAPi";

const ProtectedRoute = ({ children }) => {
const { token, loading } = useContext(BioData);

  if (loading) return null;

  return token ? children : <Navigate to="/login" replace /> ;

  

};

export default ProtectedRoute;
