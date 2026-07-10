// src/pages/Events.jsx
import eventsImg from "../assets/events.png";

export default function Events() {
  return (
    <div className="page">
      <section className="section">
        <div className="section-text">
          <h1>Company Events Management</h1>
          <p>
            Organizing and managing corporate events, training programs, and workforce development initiatives.
          </p>
        </div>
        <div className="section-image">
          <img src={eventsImg} alt="Events Management" />
        </div>
      </section>
    </div>
  );
}
