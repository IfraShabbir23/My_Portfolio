import React from "react";
import "../styles/About.css";
import profile from "../assets/profile.jpg";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-left">
          <img src={profile} alt="Ifra" className="profile-pic" />
        </div>
        <div className="about-right">
          <h2>About Me</h2>
          <p>
            Hi! I'm Ifra, a Frontend Web Developer passionate about crafting responsive and efficient web applications. I hold a BSCS degree and thrive on solving complex problems with clean code.
          </p>
          <ul className="skills-list">
            <li>React.js & JavaScript</li>
            <li>HTML5 & CSS3</li>
            <li>Responsive & Mobile-first Design</li>
            <li>Version Control with Git</li>
            <li>Continuous Learning & Collaboration</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
