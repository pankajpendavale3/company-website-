// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import logo from "../assets/home-banner.png"; // place your logo in /src/assets

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src={logo} alt="USA Industrial Services Logo" className="logo-img" />
        <h2 className="brand-name">USA Industrial Services</h2>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/it-projects">IT Projects</Link></li>
        <li><Link to="/company-projects">Company Projects</Link></li>
        <li><Link to="/events">Events</Link></li>
        <li><Link to="/pan-india">Pan India</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}
