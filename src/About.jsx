export default function About() {
  return (
    <div className="about fade-in">

      <h2 className="section-title neon-title">About Me</h2>
      <p className="section-subtitle text-muted">
        Developer • Unity Engineer • Project Lead
      </p>

      <p className="about-intro text-muted">
         I work on Unity projects, full-stack applications, and project
        management tasks. I build features, improve performance, and help
        teams stay organized and on schedule.
      </p>

      <div className="about-divider"></div>

      <div className="about-stats">
        <div className="stat-card glass hover-lift">
          <span className="stat-number">4+</span>
          <span className="stat-label">Years Experience</span>
        </div>

        <div className="stat-card glass hover-lift">
          <span className="stat-number">15+</span>
          <span className="stat-label">Projects Built</span>
        </div>

        <div className="stat-card glass hover-lift">
          <span className="stat-number">3</span>
          <span className="stat-label">Core Specialties</span>
        </div>
      </div>

      <div className="about-grid">
        <div className="about-card glass hover-lift">
          <h3 className="about-card-title">Unity & VR Development</h3>
          <p className="about-card-text text-muted">
            World building, C# gameplay systems, scene optimization,
            VR performance tuning, and interactive environments.
          </p>
        </div>

        <div className="about-card glass hover-lift">
          <h3 className="about-card-title">Full-Stack Software</h3>
          <p className="about-card-text text-muted">
                        React, Node.js, REST APIs, UI components, database work,
            and clean scalable code.

          </p>
        </div>

        <div className="about-card glass hover-lift">
          <h3 className="about-card-title">Project Leadership</h3>
          <p className="about-card-text text-muted">
             Sprint planning, assigning tasks, tracking progress,
            supporting teams, and improving workflows.
          </p>
        </div>
      </div>

      <p className="about-quote neon-text fade-in">
        “I love creating things that feel alive — worlds, systems, and
        experiences that people remember.”
      </p>

      <div className="decor-row-about">
        <div className="decor-dot-about"></div>
        <div className="decor-dot-about"></div>
        <div className="decor-dot-about"></div>
      </div>

    </div>
  );
}
