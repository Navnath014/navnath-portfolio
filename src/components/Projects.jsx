
const projects = [
  {
    number: "01",
    title: "TalentAI",
    category: "AI POWERED RECRUITMENT PLATFORM",
    description:
      "An AI-powered job and recruitment platform designed to simplify the job application process and connect job seekers with opportunities.",
    features: [
      "User Registration & Login",
      "Job Listings",
      "Job Applications",
      "Resume Analysis",
    ],
    technologies: [
      "Full-Stack Development",
      "API Integration",
      "Database Management",
    ],
    liveUrl: "https://talent-ai-mu.vercel.app",
  },
  {
    number: "02",
    title: "AI Resume Analyzer",
    category: "ARTIFICIAL INTELLIGENCE",
    description:
      "An AI-powered web application that analyzes uploaded resumes and provides useful suggestions to improve resume quality and career opportunities.",
    features: [
      "PDF Resume Upload",
      "AI-Powered Resume Analysis",
      "Resume Evaluation",
      "Improvement Suggestions",
    ],
    technologies: [
      "Python",
      "AI",
      "Web Development",
    ],
    liveUrl: "https://ai-resume-analyzer-o0ej.onrender.com",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section section">
      <div className="projects-heading">
        <span className="section-subtitle">MY WORK</span>

        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>

        <p>
          A collection of projects that showcase my
          development journey and technical skills.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article
            className="project-card"
            key={project.title}
          >
            <div className="project-top">
              <span className="project-number">
                / {project.number}
              </span>

              <span className="project-category">
                {project.category}
              </span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-details">
              <h4>Key Features</h4>

              <ul className="project-features">
                {project.features.map((feature) => (
                  <li key={feature}>
                    <span>↗</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>

            <div className="project-actions">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn project-link"
              >
                Live Demo ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
