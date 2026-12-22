import { useEffect } from 'react';
import { PROJECTS } from '../data/projects';
import { IconArrowLeft, IconArrowRight, IconClose } from './Icons';

interface ProjectDetailModalProps {
  projectIndex: number | null;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
}

export function ProjectDetailModal({
  projectIndex,
  onClose,
  onSelectIndex,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (projectIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((projectIndex + 1) % PROJECTS.length);
      if (e.key === 'ArrowLeft')
        onSelectIndex((projectIndex - 1 + PROJECTS.length) % PROJECTS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [projectIndex, onClose, onSelectIndex]);

  if (projectIndex === null) return null;
  const project = PROJECTS[projectIndex];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      onClick={onClose}
    >
      <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-bar">
          <span className="modal-index-tag">
            HWY·2026·P{project.index} · {project.client.toUpperCase()} · {project.year}
          </span>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project detail"
          >
            <IconClose />
          </button>
        </div>

        <div className="detail-hero-grid">
          <div className="detail-hero-image">
            <img src={project.image} alt={project.title} />
          </div>

          <div>
            <h2 className="detail-title">{project.title}</h2>
            <p className="detail-summary">{project.summary}</p>
            <div className="detail-metrics-row">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <div className="metric-cell-label">{m.label}</div>
                  <div className="metric-cell-val">{m.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="detail-highlights">
          <h3>CURATORIAL NOTES & EXECUTION</h3>
          <ul>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="detail-footer-nav">
          <button
            type="button"
            className="nav-pill"
            onClick={() => onSelectIndex((projectIndex - 1 + PROJECTS.length) % PROJECTS.length)}
          >
            <IconArrowLeft size={14} />
            <span>Previous Work</span>
          </button>

          <button
            type="button"
            className="nav-pill"
            onClick={() => onSelectIndex((projectIndex + 1) % PROJECTS.length)}
          >
            <span>Next Work</span>
            <IconArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
