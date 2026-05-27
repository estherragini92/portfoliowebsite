import React, { useState } from "react";
import { Menu, X, Download } from "lucide-react";
import resume from "../assets/esther updated resume.pdf";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#home" className="logo">
          Esther<span>Ragini.</span>
        </a>

        <ul className={open ? "nav-links active" : "nav-links"}>
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>
                {link}
              </a>
            </li>
          ))}
        </ul>

        <a href={resume} download className="resume-btn">
          Resume <Download size={16} />
        </a>

        <button className="menu-btn" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;