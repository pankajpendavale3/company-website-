// src/pages/Manpower.jsx
import manpowerImg from "../assets/manpower.jpg";

export default function Manpower() {
  return (
    <div className="page">
      <section className="section">
        <div className="section-text">
          <h1>Manpower Solutions</h1>
          <p>
            End-to-end workforce supply, placement, and management services tailored
            for industrial and corporate sectors.
          </p>
        </div>
        <div className="section-image">
          <img src={manpowerImg} alt="Manpower Solutions" />
        </div>
      </section>
    </div>
  );
}
