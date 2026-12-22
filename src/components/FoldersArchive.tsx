import { useState } from 'react';
import { museumAudio } from '../audio/museumAudio';
import { PROJECTS } from '../data/projects';
import { IconArrowRight } from './Icons';

interface FoldersArchiveProps {
  onOpenProject: (idx: number) => void;
}

export function FoldersArchive({ onOpenProject }: FoldersArchiveProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeProj = PROJECTS[selectedIdx] ?? PROJECTS[0];

  return (
    <section className="folders-cabinet" aria-label="3D Archive Folder Cabinet">
      {/* Left Column: Spacious Non-Overlapping 3D Crimson-Velvet Folder Drawers */}
      <div className="cabinet-drawers-col">
        <div className="folio-cabinet-header">
          <h2 className="folders-title">Archive Cabinet</h2>
          <p className="folders-sub">
            Pilih laci arsip untuk menarik dokumen karya ke atas meja sorot pameran.
          </p>
        </div>

        <div className="drawer-list" role="listbox" aria-label="Archive folders">
          {PROJECTS.map((proj, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={proj.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`drawer-item ${isSelected ? 'is-selected' : ''}`}
                onMouseEnter={() => {
                  if (idx !== selectedIdx) museumAudio.playRingStep();
                  setSelectedIdx(idx);
                }}
                onFocus={() => {
                  if (idx !== selectedIdx) museumAudio.playRingStep();
                  setSelectedIdx(idx);
                }}
                onClick={() => onOpenProject(idx)}
              >
                <div className="drawer-body">
                  <div className="drawer-left-meta">
                    <span className="drawer-index">{proj.index}</span>
                    <div className="drawer-text-group">
                      <span className="drawer-title">{proj.title}</span>
                      <span className="drawer-disc">
                        {proj.discipline} · {proj.year}
                      </span>
                    </div>
                  </div>

                  {/* Mini inner sheet peeking out cleanly to the right on hover/select */}
                  <div className="drawer-mini-sheet">
                    <img src={proj.image} alt="" aria-hidden="true" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Illuminated 3D Sleeve Pedestal where Active Sheet Emerges */}
      <aside className="cabinet-pedestal-col" aria-live="polite">
        <div className="pedestal-3d-stage">
          <div className="pedestal-folder-sleeve">
            <div className="pedestal-sleeve-back">
              <span className="pedestal-brass-badge">
                HWY·2026·P{activeProj.index} · {activeProj.shortTitle}
              </span>
            </div>

            {/* Artwork sheet animates smoothly out of the 3D museum sleeve on selection change */}
            <div
              key={activeProj.id}
              className="pedestal-emerged-sheet"
              onClick={() => onOpenProject(selectedIdx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenProject(selectedIdx);
                }
              }}
              aria-label={`Open ${activeProj.title} case study`}
            >
              <img src={activeProj.image} alt={activeProj.title} />
              <div className="pedestal-sheet-sheen" />
            </div>

            <div className="pedestal-sleeve-front">
              <div className="pedestal-front-details">
                <h3 className="pedestal-front-title">{activeProj.title}</h3>
                <p className="pedestal-front-meta">
                  {activeProj.client} · {activeProj.role} · {activeProj.year}
                </p>
                <p className="pedestal-front-summary">{activeProj.summary}</p>
              </div>

              <div className="pedestal-front-footer">
                <div className="pedestal-metrics-inline">
                  {activeProj.metrics.map((m) => (
                    <div key={m.label} className="folio-metric-pill">
                      <span className="folio-metric-lbl">{m.label}</span>
                      <strong className="folio-metric-val">{m.value}</strong>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="cta-primary"
                  onClick={() => onOpenProject(selectedIdx)}
                >
                  <span>Open Case Study</span>
                  <IconArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </section>
  );
}
