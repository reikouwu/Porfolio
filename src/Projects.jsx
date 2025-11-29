const unityImages = [
  "/unity1.jpg",
  "/unity2.jpg",
  "/unity3.jpg",
  "/unity4.jpg",
  "/unity5.jpg",
];

const codingProjects = [
  {
    title: "Inkling AI • Intelligent Creative Assistant",
    description:
      "A full-stack AI platform using React and Node.js with integrated AI model endpoints. Designed a fast and responsive UI, optimized workflows, and developed reusable components for creative automation.",
    tags: ["React", "Node.js", "Full-Stack", "AI"],
  },
];

const pmProjects = [
  {
    title: "Mortisian Kingdom • Technical Project Lead",
    description:
      "Led sprints, managed tasks, created timelines, coordinated development, and maintained documentation across Unity and VR pipelines.",
    tags: ["Agile", "Scrum", "Leadership"],
  },
  {
    title: "ChitChat Team Project • PM Oversight",
    description:
      "Planned workload, assigned roles, reviewed deliverables, and guided developers through backend/frontend integration and testing.",
    tags: ["Team Coordination", "Task Management"],
  },
  {
    title: "Alathra Development • Project Coordination",
    description:
      "Monitored developer workload, created milestones, ensured quality, and kept the project aligned with goals and timelines.",
    tags: ["Roadmapping", "Leadership"],
  },
];

export default function Projects() {
  return (
    <div className="projects fade-in">
      <h2 className="section-title neon-title">Projects</h2>
      <p className="section-subtitle text-muted">
        Interactive, modern, and creatively engineered work.
      </p>

      {/* UNITY GALLERY */}
      <h3 className="section-title section-spacer">Unity Gallery</h3>

      <div className="unity-grid">
        {unityImages.map((src, i) => (
          <div key={i} className="unity-card glass hover-zoom">
            <img src={src} alt="Unity Project" className="unity-img" />
          </div>
        ))}
      </div>

      {/* SOFTWARE PROJECT */}
      <h3 className="section-title section-spacer">Software Project</h3>

      <div className="project-grid">
        {codingProjects.map((item) => (
          <div key={item.title} className="project-card glass hover-lift">
            <h3 className="card-title">{item.title}</h3>
            <p className="card-desc text-muted">{item.description}</p>

            <div className="tag-row">
              {item.tags.map((t) => (
                <span key={t} className="tag neon-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* PM PROJECTS */}
      <h3 className="section-title section-spacer">
        Project Management Projects
      </h3>

      <div className="project-grid">
        {pmProjects.map((item) => (
          <div key={item.title} className="project-card glass hover-lift">
            <h3 className="card-title">{item.title}</h3>
            <p className="card-desc text-muted">{item.description}</p>

            <div className="tag-row">
              {item.tags.map((t) => (
                <span key={t} className="tag neon-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
