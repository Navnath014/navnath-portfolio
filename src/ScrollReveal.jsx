
import { useEffect } from "react";

function ScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".section, .about, .skills, .projects-section, .contact-section, .project-card, .skill-card"
    );

    elements.forEach((element) => {
      element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}

export default ScrollReveal;
