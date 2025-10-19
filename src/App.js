import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { BioPro } from './api/ContextAPi';
import Home from './Screens/Home';
import About from './Screens/About';
import Contact from './Screens/Contact';
import Shop from './Screens/Shop';
import Login from './Components/Login';
import Signup from './Components/Signup';
import ProtectedRoute from './Components/ProtectedRoute';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useLocation } from 'react-router';
import Dashboard from './Screens/Dashboard';
import Product from './Components/Product';
import SingleProduct from './Screens/SingleProduct';
import BillingDetail from './Screens/BillingDetail';
import CartPage from './Components/CartPage';
import Checkout from './Components/Checkout';
function App() {
  const router = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;
  // console.log(location.pathname)
  useEffect(()=>{
    if(pathname == "/") {
      router("/home");
    }
    return;
  },[])
  return (

    <BioPro>
      <Routes>
        <Route path="/billingDetail" element={<BillingDetail />} />
        <Route path="shop/buy/checkout/:id" element={<Checkout />} />
        <Route path="/shop/buy/cartpage/:id" element={<CartPage />} />
        <Route path="/Product" element={<Product />} />
        <Route path="/shop/buy/:id" element={<SingleProduct />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
        <Route path="/shop" element={<ProtectedRoute><Shop /></ProtectedRoute>} />
      </Routes>
      <ToastContainer />
    </BioPro>
  );
}

export default App;
