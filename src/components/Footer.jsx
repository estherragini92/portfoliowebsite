import React from "react";

import {
  FaGithub,
  FaLinkedin,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <h2>
          Esther<span>Ragini.</span>
        </h2>

        <p>
          Designing modern, responsive, and animated websites
          with creativity and passion.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-socials">

          <a
            href="https://github.com/estherragini92"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="#"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

        </div>

        <a href="#home" className="scroll-top">
          <FaArrowUp />
        </a>

        <div className="footer-bottom">
          <p>
            © 2026 Esther Ragini. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;