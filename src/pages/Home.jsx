// src/pages/Home.jsx
import heroImg from "../assets/home-banner.png";

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <img src={heroImg} alt="Company Banner" className="hero-img" />
        <div className="hero-text">
          <h1>USA Industrial Services Pvt. Ltd.</h1>
          <p>
            Professionally managed organization providing NAPS, MSDE & Manpower Solutions.
            Established in 2026 with Pan India presence.
          </p>
           <button className="cta-btn">Explore Services</button>
        </div>
      </section>
    </div>
  );
}
