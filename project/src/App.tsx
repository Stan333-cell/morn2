import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation'; 
import Footer from './components/Footer'; 

// 1. ACTIVE IMPORTS
import Home from './pages/Home';
import About from './pages/About';

// 2. COMMENTED OUT IMPORTS (We will uncomment these as we build them)
// import Services from './pages/Services';
// import Gallery from './pages/Gallery';
// import Contact from './pages/Contact';
// import Booking from './pages/Booking';
// import Privacy from './pages/Privacy';
// import Terms from './pages/Terms';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0C0C0F] text-[#F0EDE8] font-sans selection:bg-[#CC1010] selection:text-white">
        <Navigation />
        
        <main>
          <Routes>
            {/* THIS is what makes the Homepage load first. path="/" is your default URL */}
            <Route path="/" element={<Home />} />
            
            {/* The About page */}
            <Route path="/about" element={<About />} />
            
            {/* COMMENTED OUT ROUTES */}
            {/* <Route path="/services" element={<Services />} /> */}
            {/* <Route path="/gallery" element={<Gallery />} /> */}
            {/* <Route path="/contact" element={<Contact />} /> */}
            {/* <Route path="/booking" element={<Booking />} /> */}
            {/* <Route path="/privacy-policy" element={<Privacy />} /> */}
            {/* <Route path="/terms" element={<Terms />} /> */}
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}