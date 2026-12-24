
function About() {
  const highlights = [
    {
      number: "01",
      title: "Web Development",
      description:
        "Building responsive and interactive web applications using modern technologies.",
    },
    {
      number: "02",
      title: "Full Stack Development",
      description:
        "Working with frontend, backend, APIs and database technologies.",
    },
    {
      number: "03",
      title: "AI & Innovation",
      description:
        "Exploring artificial intelligence and developing practical software solutions.",
    },
  ];

  return (
    <section id="about" className="about section">
      <div className="about-heading">
        <span className="section-subtitle">GET TO KNOW ME</span>

        <h2 className="section-title">
          About <span>Me</span>
        </h2>

        <p>
          A little introduction about my background,
          interests and career goals.
        </p>
      </div>

      <div className="about-layout">
        <div className="about-card">
          <span className="about-label">WHO I AM</span>

          <h3>
            Passionate about building
            <span> digital experiences.</span>
          </h3>

          <p>
            I am a Computer Engineering student with a strong
            interest in software development and modern web
            technologies.
          </p>

          <p>
            I work with technologies like HTML, CSS,
            JavaScript and the MERN stack to build responsive
            websites and web applications.
          </p>

          <p>
            I am also interested in Artificial Intelligence
            and creating innovative products that solve
            real-world problems.
          </p>

          <p>
            My goal is to become a skilled software developer
            and build impactful technology products.
          </p>

          <div className="about-education">
            <span>EDUCATION</span>
            <h4>BE - Computer Engineering</h4>
            <p>NBN Sinhgad College of Engineering</p>
          </div>
        </div>

        <div className="about-highlights">
          {highlights.map((item) => (
            <div className="about-highlight-card" key={item.number}>
              <span className="highlight-number">
                {item.number}
              </span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className="highlight-arrow">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
