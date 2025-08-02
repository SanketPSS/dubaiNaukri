// import 'bootstrap/dist/css/bootstrap.min.css';
import 'owl.carousel/dist/assets/owl.carousel.css';
import "./variables.css"
import "./index.css"
import "./App"
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navigation from "./Components/Navigation";
import Footer from './Components/Footer';
import Home from './Pages/Home';
import Services from './Pages/Services';
import Contact from './Pages/Contact';
import About from './Pages/About';
import { Route, Routes } from 'react-router-dom';
import ModalContact from './Components/ModalContact';
import ScrollToTop from './Components/ScrollToTop';
import Preloader from './Components/Preloader';

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
    });
    AOS.refresh(); // Recalculates all of the positions of the elements on the page
  }, []);
  return (
    <div>
      <Preloader/>
      <Navigation />
      <ModalContact/>
      <ScrollToTop/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/services' element={<Services />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
