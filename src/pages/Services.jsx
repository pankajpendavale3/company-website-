// src/pages/Services.jsx
import "./Services.css";
import meeting1 from "../assets/meeting1.jpg"; // top photo 1
import meeting2 from "../assets/meeting2.jpg"; // top photo 2

export default function Services() {
  return (
    <div className="services-page">
      {/* Top Section with photos + text */}
      <section className="services-top">
        <img src={meeting1} alt="Business Meeting" />
        <img src={meeting2} alt="Collaboration" />
        <div className="services-top-text">
          <h1>Our Foundation & Core Services</h1>
          <p>
            USA Industrial Services Private Limited is a professionally managed
            organization established in 2026, delivering specialized workforce
            and skill development solutions across India.
          </p>
        </div>
      </section>

      {/* Services Row */}
      <section className="services-row">
        <div className="service-box">
          <h2>01 NAPS</h2>
          <p>
            Connecting apprentices with industry opportunities to build a skilled
            workforce pipeline.
          </p>
        </div>

        <div className="service-box">
          <h2>02 MSDE</h2>
          <p>
            Aligned programs to enhance employability and drive national skill
            advancement.
          </p>
        </div>

        <div className="service-box">
          <h2>03 Manpower Solutions</h2>
          <p>
            End-to-end workforce supply, placement, and management services
            tailored for industrial and corporate sectors.
          </p>
        </div>
      </section>
    </div>
  );
}
