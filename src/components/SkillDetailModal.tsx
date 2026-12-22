import { useEffect } from 'react';
import { PROJECTS, SKILLS } from '../data/projects';
import { IconArrowLeft, IconArrowRight, IconClose } from './Icons';
import { SkillArtwork } from './SkillArtwork';

interface SkillDetailModalProps {
  skillIndex: number | null;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
  onOpenProject: (projectIdx: number) => void;
}

export function SkillDetailModal({
  skillIndex,
  onClose,
  onSelectIndex,
  onOpenProject,
}: SkillDetailModalProps) {
  useEffect(() => {
    if (skillIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((skillIndex + 1) % SKILLS.length);
      if (e.key === 'ArrowLeft') onSelectIndex((skillIndex - 1 + SKILLS.length) % SKILLS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [skillIndex, onClose, onSelectIndex]);

  if (skillIndex === null) return null;
  const skill = SKILLS[skillIndex];

  const relatedProjects = skill.relatedProjectIds
    .map((id) => ({
      id,
      idx: PROJECTS.findIndex((p) => p.id === id),
    }))
    .filter((item) => item.idx !== -1)
    .map((item) => ({
      idx: item.idx,
      project: PROJECTS[item.idx],
    }));

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${skill.title} capability detail`}
      onClick={onClose}
    >
      <div className="detail-modal skill-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-bar">
          <span className="modal-index-tag">
            HWY·2026·S{skill.index} · {skill.category.toUpperCase()}
          </span>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close skill detail"
          >
            <IconClose />
          </button>
        </div>

        <div className="detail-hero-grid">
          <div className="detail-hero-image">
            <SkillArtwork icon={skill.icon} title={skill.title} />
          </div>

          <div>
            <h2 className="detail-title">{skill.title}</h2>
            <p className="detail-summary">{skill.summary}</p>
            <div className="skill-tools-row" aria-label="Core tools">
              {skill.tools.map((tool) => (
                <span key={tool} className="skill-tool-chip">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="detail-highlights">
          <h3>CAPABILITIES &amp; FOCUS</h3>
          <ul>
            {skill.capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {relatedProjects.length > 0 && (
          <div className="skill-related-block">
            <h3 className="skill-related-heading">APPLIED IN WORKS</h3>
            <div className="skill-related-row">
              {relatedProjects.map(({ idx, project }) => (
                <button
                  key={project.id}
                  type="button"
                  className="skill-related-btn"
                  onClick={() => {
                    onClose();
                    onOpenProject(idx);
                  }}
                >
                  <span>{project.index}</span>
                  <span>·</span>
                  <span>{project.title}</span>
                  <IconArrowRight size={13} />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="detail-footer-nav">
          <button
            type="button"
            className="nav-pill"
            onClick={() => onSelectIndex((skillIndex - 1 + SKILLS.length) % SKILLS.length)}
          >
            <IconArrowLeft size={14} />
            <span>Previous Skill</span>
          </button>

          <button
            type="button"
            className="nav-pill"
            onClick={() => onSelectIndex((skillIndex + 1) % SKILLS.length)}
          >
            <span>Next Skill</span>
            <IconArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
