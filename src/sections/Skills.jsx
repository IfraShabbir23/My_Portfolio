import React, { useEffect } from "react";
import "../styles/Skills.css";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaJs,
  FaReact,
  FaMobileAlt,
} from "react-icons/fa";

const skills = [
  { name: "HTML5", icon: <FaHtml5 /> },
  { name: "CSS3", icon: <FaCss3Alt /> },
  { name: "Bootstrap", icon: <FaBootstrap /> },
  { name: "JavaScript", icon: <FaJs /> },
  { name: "React.js", icon: <FaReact /> },
  { name: "React Native", icon: <FaMobileAlt /> },
];

const Skills = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container" data-aos="fade-up">
        <h2>My Skills</h2>
        <div className="skills-grid-wrapper">
  <div className="skills-grid">
    {skills.map((skill, index) => (
      <div
        className="skill-card"
        key={index}
        data-aos="zoom-in"
        data-aos-delay={index * 100}
      >
        <div className="icon">{skill.icon}</div>
        <p>{skill.name}</p>
      </div>
    ))}
  </div>
</div>

      </div>
    </section>
  );
};

export default Skills;


