import logo from './logo.svg';
import './App.css';
import Home from './Screens/Home';
import About from './Screens/About';
import Contact from './Screens/Contact'
import Shop from './Screens/Shop'
import {Routes,Route} from 'react-router';

  function App(){
   
  return (
  <>
  <Routes> 
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shop" element={<Shop />} />
      </Routes> 
   </>
  );
  }

export default App;
