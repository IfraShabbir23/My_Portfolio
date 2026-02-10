// sections/Projects.jsx
import React from "react";
import "../styles/Projects.css";

const projects = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio built with React and styled with CSS modules.",
    link: "https://your-portfolio-link.com",
  },
  {
    title: "Weather App",
    description: "Fetches real-time weather data using OpenWeatherMap API.",
    link: "https://your-weatherapp-link.com",
  },
  {
    title: "To-Do App",
    description: "A responsive and simple to-do list built using React hooks.",
    link: "https://your-todo-link.com",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
  <div key={project.title} className="project-card" tabIndex={0}>
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    <a href={project.link} target="_blank" rel="noopener noreferrer">
      View Project →
    </a>
  </div>
))}
      </div>
    </section>
  );
};

export default Projects;
