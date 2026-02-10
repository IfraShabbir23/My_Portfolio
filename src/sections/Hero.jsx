import React, { useEffect } from "react";
import "../styles/Hero.css";
import profilePic from "../assets/profile.jpg";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaEnvelope, FaFileAlt } from "react-icons/fa";

function Hero() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container" data-aos="fade-up">
        <img
          src={profilePic}
          alt="Ifra Shabbir"
          className="hero-img"
        />

        <h1 className="typing-header">
          IfraShabbir __ Frontend Developer
        </h1>

        <div className="subtext-wrapper">
            <p className="hero-subtext">
              I build elegant, user-focused web experiences using React, HTML, CSS, and JavaScript.
              <br />
              Clean code. Smooth UIs. Thoughtful design.
            </p>
        </div>

        <div className="hero-buttons">
          <a href="#contact" className="btn btn-gradient">
            <FaEnvelope className="btn-icon" />
            Connect with Me
          </a>
          <a
            href="/IfraShabbirCV.pdf"
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFileAlt className="btn-icon" />
            My Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;