export default function About() {
  return (
    <div className="about">
      <h2 className="section-title">About Me</h2>
      <p className="section-subtitle text-muted">
        Developer with experience in Unity, full-stack applications, and project coordination.
      </p>

      <p className="about-text text-muted">
        I have led and contributed to projects involving Unity development,
        React applications, backend systems, and cross-functional workflows.
        My experience includes programming interactive features, building
        multiplayer VR environments, optimizing performance, coordinating
        teams, managing backlogs, and delivering projects using Agile and Scrum.
      </p>

      <div className="about-skills">
        <div className="about-skill">
          <h3 className="about-skill-title">Unity & VR Development</h3>
          <p className="about-skill-text text-muted">
            C# scripting, avatar systems, physics, gameplay mechanics,
            world building, optimization, and asset pipeline management.
          </p>
        </div>

        <div className="about-skill">
          <h3 className="about-skill-title">Web & Full-Stack Development</h3>
          <p className="about-skill-text text-muted">
            React, JavaScript, Python, Node.js, Express, REST APIs, UI/UX,
            database integration, and responsive interfaces.
          </p>
        </div>

        <div className="about-skill">
          <h3 className="about-skill-title">Project Leadership</h3>
          <p className="about-skill-text text-muted">
            Sprint planning, task management, roadmap creation,
            documentation, team coordination, and process improvement.
          </p>
        </div>
      </div>
    </div>
  );
}
