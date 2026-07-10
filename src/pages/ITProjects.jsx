// src/pages/ITProjects.jsx
import itImg from "../assets/it-projects.jpg";

export default function ITProjects() {
  return (
    <div className="page">
      <section className="section">
        <div className="section-text">
          <h1>IT Projects</h1>
          <p>
            Delivering professional IT solutions and project management services aligned with industry needs.
          </p>
        </div>
        <div className="section-image">
          <img src={itImg} alt="IT Projects" />
        </div>
      </section>
    </div>
  );
}
