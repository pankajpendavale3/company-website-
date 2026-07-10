// src/pages/PanIndia.jsx
import panIndiaImg from "../assets/pan-india.jpg";

export default function PanIndia() {
  return (
    <div className="page">
      <section className="section">
        <div className="section-text">
          <h1>Pan India Presence</h1>
          <p>
            Delivering workforce solutions and projects across India with a strong national footprint.
          </p>
        </div>
        <div className="section-image">
          <img src={panIndiaImg} alt="Pan India Presence" />
        </div>
      </section>
    </div>
  );
}
