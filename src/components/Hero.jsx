import React from "react";
import profile from "../assets/profile.jpeg";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <p className="hero-subtitle">Frontend Developer</p>

        <h1>
          Hi, I'm <span>Esther Ragini</span>
        </h1>

        <h2>I build modern and animated websites.</h2>

        <p className="hero-description">
          Passionate about creating beautiful user experiences with React,
          animations, and modern UI design.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-right">
        <div className="image-wrapper">
          <img src={profile} alt="Esther Ragini" />
        </div>
      </div>
    </section>
  );
};

export default Hero;