export default function About() {
  return (
    <div className="about fade-in">

      <h2 className="section-title neon-title">About Me</h2>
      <p className="section-subtitle text-muted">
        Developer • Unity Engineer • Project Lead
      </p>

      <p className="about-intro text-muted">
        I build immersive worlds, interactive systems, and intelligent
        applications. My work blends Unity engineering, full-stack software,
        and project leadership to deliver high-impact digital experiences
        across gaming, AI, and modern web technologies.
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
            World building, C# gameplay systems, avatar mechanics, scene
            optimization, and performance tuning for VR titles.
          </p>
        </div>

        <div className="about-card glass hover-lift">
          <h3 className="about-card-title">Full-Stack Software</h3>
          <p className="about-card-text text-muted">
            React interfaces, Node.js APIs, AI integrations, database design,
            and scalable application architecture.
          </p>
        </div>

        <div className="about-card glass hover-lift">
          <h3 className="about-card-title">Project Leadership</h3>
          <p className="about-card-text text-muted">
            Leading teams, sprint planning, Agile workflows, roadmap creation,
            delegation, and pipeline optimization.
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
