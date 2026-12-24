
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollReveal from "./ScrollReveal";

import heroImage from "./assets/hero.png";
import "./App.css";

function App() {
  const roles = [
    "MERN Stack Developer",
    "Frontend Developer",
    "AI/ML Enthusiast",
    "Future Software Engineer"
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // TYPING ANIMATION
  useEffect(() => {
    const currentRole = roles[roleIndex];

    let speed = isDeleting ? 45 : 90;

    if (!isDeleting && displayText === currentRole) {
      speed = 1500;
    }

    if (isDeleting && displayText === "") {
      const timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 300);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1)
      );

      if (!isDeleting && displayText === currentRole) {
        setIsDeleting(true);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  // MOUSE FOLLOWING BACKGROUND GLOW
  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty(
        "--mouse-x",
        `${e.clientX}px`
      );

      document.documentElement.style.setProperty(
        "--mouse-y",
        `${e.clientY}px`
      );
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      {/* PREMIUM ANIMATED BACKGROUND */}
      <div className="ambient-background">
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>
        <div className="glow glow-three"></div>

        <div className="background-grid"></div>

        {/* FLOATING PARTICLES */}
        <div className="particles">
          {Array.from({ length: 35 }).map((_, index) => (
            <span key={index}></span>
          ))}
        </div>
      </div>

      {/* SCROLL REVEAL */}
      <ScrollReveal />

      {/* NAVBAR */}
      <Navbar />

      <main>
        {/* HOME SECTION */}
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="greeting">HELLO, I'M</p>

            <h1>
              Navnath <span>Yajagar.</span>
            </h1>

            {/* TYPING ROLE ANIMATION */}
            <h2 className="animated-role">
              {displayText}
              <span className="typing-cursor">|</span>
            </h2>

            <p className="hero-description">
              Computer Engineering student passionate about
              building modern, responsive and interactive
              web applications using the MERN stack.
              Exploring AI and turning ideas into real-world products.
            </p>

            {/* HERO BUTTONS */}
            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                View Projects ↗
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>

              <a
                href="/resume.pdf"
                download="Navnath_Yajagar_Resume.pdf"
                className="secondary-btn"
              >
                Download Resume ↓
              </a>
            </div>

            <p className="hero-location">
              📍 India · Open to Opportunities
            </p>
          </div>

          {/* HERO IMAGE */}
          
{/* HERO IMAGE + FLOATING TECH LOGOS */}
<div className="hero-image">
  <img
    src={heroImage}
    alt="Developer Illustration"
  />

  <div className="tech-icon react-icon">
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
      alt="React"
    />
  </div>

  <div className="tech-icon js-icon">
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
      alt="JavaScript"
    />
  </div>

  <div className="tech-icon python-icon">
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
      alt="Python"
    />
  </div>

  <div className="tech-icon mongo-icon">
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
      alt="MongoDB"
    />
  </div>

  <div className="tech-icon node-icon">
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
      alt="Node.js"
    />
  </div>
</div>


          {/* SCROLL INDICATOR */}
          <div className="scroll-indicator">
            Scroll to explore ↓
          </div>
        </section>

        {/* ABOUT */}
        <About />

        {/* SKILLS */}
        <Skills />

        {/* PROJECTS */}
        <Projects />

        {/* CONTACT */}
        <Contact />
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}

export default App;
