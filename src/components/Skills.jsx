import React from "react";

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React JS",
  "Bootstrap",
  "Tailwind CSS",
  "Git & GitHub",
  "Responsive Design",
  "UI / UX Design",
  "Figma",
  "Web Animation",
  "Frontend Development",
];

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <p className="section-subtitle">MY SKILLS</p>

        <h2>
          Technologies I <span>Work With</span>
        </h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;