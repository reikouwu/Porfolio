import { useState } from "react";

const unityImages = [
  "/unity1.png",
  "/unity2.png",
  "/unity3.png",
  "/unity4.png",
  "/unity5.png",
  "/unity6.png",
];

const codingProjects = [
  {
    title: "Inkling AI • Intelligent Creative Assistant",
    description:
      "A full-stack AI platform using React and Node.js with integrated AI endpoints. Built UI components, improved workflows, and engineered creative automation tools.",
    tags: ["React", "Node.js", "Full-Stack", "AI"],
  },
];

const pmProjects = [
  {
    title: "MK • Technical Project Lead",
    description:
      "Led sprints, created timelines, optimized pipelines, and coordinated Unity + VR development cycles.",
    tags: ["Agile", "Scrum", "Leadership"],
  },
  {
    title: "ChitChat Team Project • PM Oversight",
    description:
      "Assigned roles, organized tasks, supported integration, and reviewed deliverables for a stable final release.",
    tags: ["Team Coordination", "Task Management"],
  },
  {
    title: "Alathra Development • Project Coordination",
    description:
      "Balanced developer workload, created milestones, and aligned production goals with long-term project direction.",
    tags: ["Roadmapping", "Leadership"],
  },
];

export default function Projects() {
  const [modalImage, setModalImage] = useState(null);

  return (
    <div className="projects fade-in">
      <h2 className="section-title neon-title">Projects</h2>
      <p className="section-subtitle text-muted">
        Interactive, modern, and creatively engineered work.
      </p>

      <div className="project-divider"></div>
      <h3 className="section-title section-spacer neon-title-sm">Unity Gallery</h3>

      <div className="unity-grid unity-large">
        {unityImages.map((src, i) => (
          <div
            key={i}
            className="unity-card glass hover-zoom"
            onClick={() => setModalImage(src)}
          >
            <img src={src} alt={`Unity ${i}`} className="unity-img" />
          </div>
        ))}
      </div>
      {modalImage && (
        <div className="modal-overlay" onClick={() => setModalImage(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={() => setModalImage(null)}>
              ✕
            </button>
            <img src={modalImage} className="modal-image" />
          </div>
        </div>
      )}

      <div className="project-divider"></div>
      <h3 className="section-title section-spacer neon-title-sm">
        Featured Software Project
      </h3>

      <div className="feature-card glass hover-lift fade-in">
        {codingProjects.map((item) => (
          <div key={item.title}>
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

      <div className="project-divider"></div>
      <h3 className="section-title section-spacer neon-title-sm">
        Project Management Work
      </h3>

      <div className="project-grid">
        {pmProjects.map((item) => (
          <div key={item.title} className="project-card glass hover-lift fade-in">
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

      <div className="decor-row-about">
        <div className="decor-dot-about"></div>
        <div className="decor-dot-about"></div>
        <div className="decor-dot-about"></div>
      </div>
    </div>
  );
}
