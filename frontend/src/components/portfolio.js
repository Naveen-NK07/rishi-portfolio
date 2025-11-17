import React, { useState } from "react";
import { Link } from "react-router-dom";
import profilePic from "../profile.jpeg";

function Portfolio() {
  const [showPersonal, setShowPersonal] = useState(false);
  const [showEducation, setShowEducation] = useState(false);
  const [showSkills, setShowSkills] = useState(false);
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="portfolio-wrapper">
      {/* ---------- PROFILE SECTION ---------- */}
      <div className="profile-card">
        <img src={profilePic} alt="Profile" />
        <h1>RISHIKESH J</h1>
        <p className="role">Full-Stack Developer</p>
      </div>

      {/* ---------- ABOUT ME ---------- */}
      <div className="info-box">
        <h2>About Me</h2>
        <p>
          I am a passionate Full-Stack Developer skilled in building responsive web
          applications using modern technologies like React, Node.js, and Python.
          I focus on writing clean, efficient, and scalable code to deliver a
          seamless user experience.
        </p>
      </div>

      {/* ---------- PERSONAL INFO ---------- */}
      <div className="info-box collapsible">
        <h2 onClick={() => setShowPersonal(!showPersonal)}>
          Personal Information {showPersonal ? "▲" : "▼"}
        </h2>
        {showPersonal && (
          <ul>
            <li><strong>Age:</strong> 22</li>
            <li><strong>DOB:</strong> 27 Sep 2003</li>
            <li><strong>Email:</strong> <a href="mailto:rishikesh7072@gmail.com">rishikesh7072@gmail.com</a></li>
            <li><strong>Phone:</strong> +91 63691779658</li>
            <li><strong>Languages:</strong> English, Tamil</li>
          </ul>
        )}
      </div>

      {/* ---------- EDUCATION ---------- */}
      <div className="info-box collapsible">
        <h2 onClick={() => setShowEducation(!showEducation)}>
          Education {showEducation ? "▲" : "▼"}
        </h2>
        {showEducation && (
          <ul>
            <li><strong>B.E. CSE</strong> — Dhanalakshmi College of Engineering (2021–2025) CGPA: 7.59</li>
            <li><strong>HSC (12th)</strong> — Kaligi Ranganathan Montford (2019–2020) 75%</li>
            <li><strong>SSLC (10th)</strong> — Vivekananda Vidyalaya (2017–2018) 55%</li>
          </ul>
        )}
      </div>

      {/* ---------- SKILLS ---------- */}
      <div className="info-box collapsible">
        <h2 onClick={() => setShowSkills(!showSkills)}>
          Skills {showSkills ? "▲" : "▼"}
        </h2>
        {showSkills && (
          <ul className="skills">
            <li>HTML5</li><li>CSS3</li><li>JavaScript</li>
            <li>React.js</li><li>Python</li><li>SQL</li>
          </ul>
        )}
      </div>

      {/* ---------- CONTACT LINKS ---------- */}
      <div className="info-box collapsible">
        <h2 onClick={() => setShowContact(!showContact)}>
          Contact Links {showContact ? "▲" : "▼"}
        </h2>
        {showContact && (
          <div className="contact-links">
            <a href="https://www.linkedin.com/in/rishikesh-j-674040330" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/Rishikesh-27" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.instagram.com/rishikesh_404" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        )}
      </div>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <Link to="/reviews">
          <button>⭐ Leave a Review</button>
        </Link>
      </footer>
    </div>
  );
}

export default Portfolio;
