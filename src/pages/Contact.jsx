// src/pages/Contact.jsx
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-container">
        {/* Heading */}
        <h1 className="contact-heading">Our Commitment To Excellence</h1>

        {/* Mission text */}
        <p className="contact-mission">
          We are dedicated to delivering world-class workforce solutions.
          Partner with us to build a stronger, more capable workforce for
          tomorrow. Reach out to our directors to explore collaboration
          opportunities.
        </p>

        {/* Contact list */}
        <ul className="contact-list">
          <li>
            <span>📞</span> Miss Anita D. Yadav:{" "}
            <a href="tel:+918623857244">+91-8623857244</a>
          </li>
          <li>
            <span>🌐</span> Uday P. Gaikwad:{" "}
            <a href="tel:+919422827553">+91-9422827553</a>
          </li>
          <li>
            <span>✉️</span> Sandeep B. Dhairat:{" "}
            <a href="tel:+919881883988">+91-9881883988</a>
          </li>
        </ul>
      </div>
    </div>
  );
}
