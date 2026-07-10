// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Manpower from "./pages/Manpower";
import NAPS from "./pages/NAPS";
import ITProjects from "./pages/ITProjects";
import CompanyProjects from "./pages/CompanyProjects";
import Events from "./pages/Events";
import PanIndia from "./pages/PanIndia";
import Contact from "./pages/Contact";
import Services from "./pages/Services"; // ✅ Import your combined Services page

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/manpower" element={<Manpower />} />
        <Route path="/naps" element={<NAPS />} />
        <Route path="/it-projects" element={<ITProjects />} />
        <Route path="/company-projects" element={<CompanyProjects />} />
        <Route path="/events" element={<Events />} />
        <Route path="/pan-india" element={<PanIndia />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} /> {/* ✅ lowercase path */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
