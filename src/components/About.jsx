import React from "react";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-left">
          <p className="section-subtitle">ABOUT ME</p>

          <h2>
            Creating modern websites with
            <span> creativity & passion.</span>
          </h2>
        </div>

        <div className="about-right">
          <p>
            I am Esther Ragini, a passionate frontend developer focused on
            creating responsive, attractive, and user-friendly websites using
            modern technologies.
          </p>

          <p>
            I enjoy designing smooth user experiences, animated interfaces, and
            visually appealing web applications.
          </p>

          <div className="education">
            <h3>Education</h3>

            <div className="education-card">
              <h4>Bachelor of Information Technology</h4>
              <span>2010 - 2014</span>
            </div>

            <div className="education-card">
              <h4>Higher Studies - Computer Science</h4>
              <span>2008 - 2010</span>
            </div>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <h3>10+</h3>
              <span>Projects</span>
            </div>

            <div className="about-card">
              <h3>Creative</h3>
              <span>UI Designer</span>
            </div>

            <div className="about-card">
              <h3>React</h3>
              <span>Developer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;