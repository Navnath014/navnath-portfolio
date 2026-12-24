
function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Branding */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            Navnath<span>.</span>
          </a>

          <p>
            MERN Stack Developer | AI/ML Enthusiast
          </p>

          <p className="footer-description">
            Building modern web experiences and exploring
            innovative technologies to solve real-world problems.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-navigation">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Social Links */}
        <div className="footer-social">
          <h3>Connect With Me</h3>

          <a
            href="https://github.com/Navnath014"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/navnath-yajagar-347549344"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

          <a href="mailto:navnathyajagar1111@gmail.com">
            Email ↗
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Navnath Yajagar. All Rights Reserved.
        </p>

        <a href="#home" className="back-to-top">
          Back to Top ↑
        </a>
      </div>

    </footer>
  );
}

export default Footer;
