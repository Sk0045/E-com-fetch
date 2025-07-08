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

function App() {
  return (
    <BioPro>
      <Routes>
        <Route path="/signup" element={<Signup />} />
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
