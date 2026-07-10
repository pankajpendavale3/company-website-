// src/pages/CompanyProjects.jsx
import companyImg from "../assets/company-projects.png";

export default function CompanyProjects() {
  return (
    <div className="page">
      <section className="section">
        <div className="section-text">
          <h1>Company Projects</h1>
          <p>
            Specialized workforce and skill development projects executed across India.
          </p>
        </div>
        <div className="section-image">
          <img src={companyImg} alt="Company Projects" />
        </div>
      </section>
    </div>
  );
}
