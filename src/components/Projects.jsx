import React from "react";

import toys from "../assets/projects/toys.png";
import restaurant from "../assets/projects/restaurant.png";
import fashion from "../assets/projects/fashion.png";
import construction from "../assets/projects/construction.png";
import glowify from "../assets/projects/glowify.png";
import gadgets from "../assets/projects/gadgets.png";

const projects = [
  {
    title: "Toys Website",
    image: toys,
    link: "https://estherragini92.github.io/toys/",
  },
  {
    title: "Restaurant Website",
    image: restaurant,
    link: "https://estherragini92.github.io/restaurant/",
  },
  {
    title: "Fashion Website",
    image: fashion,
    link: "https://estherragini92.github.io/fashion/",
  },
  {
    title: "Construction Website",
    image: construction,
    link: "https://estherragini92.github.io/construction/",
  },
  {
    title: "Glowify Website",
    image: glowify,
    link: "https://estherragini92.github.io/glowify/",
  },
  {
    title: "Gadgets Website",
    image: gadgets,
    link: "https://estherragini92.github.io/gadgets/",
  },
];

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <p className="section-subtitle">MY WORK</p>

        <h2>
          Featured <span>Projects</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-img">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-content">
                <span>0{index + 1}</span>
                <h3>{project.title}</h3>

                <a href={project.link} target="_blank" rel="noreferrer">
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;