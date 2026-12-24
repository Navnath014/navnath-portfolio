
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailtoLink = `mailto:navnathyajagar1111@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="contact-section section">

      {/* Heading */}
      <div className="contact-heading">
        <span className="section-subtitle">GET IN TOUCH</span>

        <h2 className="section-title">
          Let's Work <span>Together</span>
        </h2>

        <p>
          Have a project in mind or looking for a developer?
          Let's connect and create something amazing.
        </p>
      </div>

      <div className="contact-container">

        {/* Contact Information */}
        <div className="contact-info">
          <h3>Let's talk about your project</h3>

          <p>
            I'm open to internships, job opportunities,
            collaborations and freelance projects.
          </p>

          {/* Email */}
          <div className="contact-info-item">
            <div className="contact-info-icon">@</div>

            <div>
              <span>Email</span>

              <a href="mailto:navnathyajagar1111@gmail.com">
                navnathyajagar1111@gmail.com
              </a>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="contact-info-item">
            <div className="contact-info-icon">in</div>

            <div>
              <span>LinkedIn</span>

              <a
                href="https://www.linkedin.com/in/navnath-yajagar-347549344"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.linkedin.com/in/navnath-yajagar-347549344
              </a>
            </div>
          </div>

          {/* GitHub */}
          <div className="contact-info-item">
            <div className="contact-info-icon">GH</div>

            <div>
              <span>GitHub</span>

              <a
                href="https://github.com/Navnath014"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Navnath014
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>

          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Tell me about your project..."
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="contact-submit">
            Send Message <span>↗</span>
          </button>

        </form>
      </div>
    </section>
  );
}

export default Contact;
