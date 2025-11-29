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
    title: "Inkling AI • Creative Assistant",
    description:
      "Built a full-stack app with AI features using React and Node.js.",
    tags: ["React", "Node.js", "Full-Stack", "AI"],
  },
];


const pmProjects = [
  {
    title: "MK• Technical Project Lead",
    description:
      "Managed tasks, organized sprints, and supported Unity + VR development.",
    tags: ["Agile", "Scrum", "Leadership"],
  },
  {
    title: "ChitChat Team Project • PM Oversight",
    description:
      "Assigned roles, tracked progress, and reviewed team deliverables.",
    tags: ["Team Coordination", "Task Management"],
  },
  {
    title: "Alathra Development • Project Coordination",
    description:
      "Planned milestones, balanced workload, and kept the team on track.",
    tags: ["Roadmapping", "Leadership"],
  },
];

export default function Projects() {
  const [modalImage, setModalImage] = useState(null);

  return (
    <div className="projects fade-in">
      <h2 className="section-title neon-title">Projects</h2>

      <div className=""></div>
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
