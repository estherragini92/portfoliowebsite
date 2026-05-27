import React from "react";

import {
  FaGithub,
  FaLinkedin,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-left">
          <p className="section-subtitle">CONTACT</p>

          <h2>
            Let's Work <span>Together</span>
          </h2>

          <p>
            Feel free to contact me for projects, collaborations, or freelance
            opportunities.
          </p>

          <div className="contact-details">
            <div className="contact-card">
              <MdEmail />
              <span>estherragin92@gmail.com</span>
            </div>

            <div className="contact-card">
              <FaPhone />
              <span>+91 9751847627</span>
            </div>

            <div className="contact-card">
              <FaMapMarkerAlt />
              <span>Chennai, India</span>
            </div>
          </div>

          <div className="social-icons">
            <a
              href="https://github.com/estherragini92"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>
          </div>
        </div>

        <div className="contact-right">
          <form action="https://api.web3forms.com/submit" method="POST">
            <input
              type="hidden"
              name="access_key"
              value="91d6df98-b92c-48e4-8ab8-efc1ab636038"
            />

            <input type="hidden" name="subject" value="New Portfolio Message" />

            <input type="text" name="name" placeholder="Your Name" required />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <textarea
              name="message"
              rows="6"
              placeholder="Write your message..."
              required
            ></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;