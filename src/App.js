import logo from './logo.svg';
import './App.css';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import About from './pages/About';
import { BrowserRouter, Route, Routes } from "react-router";
import Contact from './pages/Contact';
import Footer from './components/Footer';
function App() {
  return (
  <>
  <BrowserRouter>
  <Navbar></Navbar>
    <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='About' element={<About></About>}></Route>
         <Route path='Contact' element={<Contact></Contact>}></Route>
        
    </Routes>
    <Footer></Footer>
  
  </BrowserRouter>

  
  
  </>
  );
}

export default App;
