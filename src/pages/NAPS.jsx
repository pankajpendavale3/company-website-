// src/pages/NAPS.jsx
import napsImg from "../assets/naps.png";

export default function NAPS() {
  return (
    <div className="page">
      <section className="section">
        <div className="section-text">
          <h1>NAPS Registration</h1>
          <p>
            Connecting apprentices with industry opportunities to build a skilled workforce pipeline.
          </p>
        </div>
        <div className="section-image">
          <img src={napsImg} alt="NAPS Program" />
        </div>
      </section>
    </div>
  );
}
