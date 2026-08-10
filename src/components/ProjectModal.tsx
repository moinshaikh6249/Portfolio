import { MdClose, MdArrowOutward } from "react-icons/md";
import "./styles/ProjectModal.css";

export interface ProjectData {
  num: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  metric?: string;
  tools: string;
  image: string;
  github?: string;
  liveDemo?: string;
}

interface Props {
  project: ProjectData | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: Props) => {
  if (!project) return null;

  return (
    <div className="project-modal-backdrop" onClick={onClose}>
      <div
        className="project-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="project-modal-close" onClick={onClose} aria-label="Close modal">
          <MdClose />
        </button>
        
        <div className="project-modal-header">
          <span className="project-modal-num">{project.num}</span>
          <div>
            <h2>{project.title}</h2>
            <h3>{project.subtitle}</h3>
          </div>
        </div>

        {project.metric && (
          <div className="project-modal-metric">
            <span>Metric / Impact:</span> <strong>{project.metric}</strong>
          </div>
        )}

        <div className="project-modal-image">
          <img src={project.image} alt={project.title} />
        </div>

        <div className="project-modal-body">
          <div className="project-modal-section">
            <h4>Problem</h4>
            <p>{project.problem}</p>
          </div>

          <div className="project-modal-section">
            <h4>Solution</h4>
            <p>{project.solution}</p>
          </div>

          <div className="project-modal-section">
            <h4>Key Features</h4>
            <ul>
              {project.features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
          </div>

          <div className="project-modal-section">
            <h4>Technologies Used</h4>
            <p className="project-modal-tools">{project.tools}</p>
          </div>

          <div className="project-modal-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-modal-btn project-modal-primary"
              >
                GitHub Repository <MdArrowOutward />
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="project-modal-btn project-modal-secondary"
              >
                Live Demo <MdArrowOutward />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
