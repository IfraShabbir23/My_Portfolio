import React from "react";
import "../styles/Resume.css";

const Resume = () => {
  return (
    <section id="resume" className="resume-section">
      <h2>My Resume</h2>
      <p>Take a look at my experience, skills, and education.</p>

      <a
        href="/IfraShabbirCV.pdf"   // 👈 direct public folder se
        target="_blank"
        rel="noopener noreferrer"
        className="download-btn"
        download="Ifra_Shabbir_Resume.pdf"
      >
        Download Resume
      </a>
    </section>
  );
};

export default Resume;
