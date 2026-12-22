import { IconFolder, IconRing } from './Icons';

export type GalleryViewMode = 'ring' | 'folders';

interface TopNavProps {
  hallLabel: string;
  viewMode: GalleryViewMode;
  inGallery: boolean;
  activeChapter: 0 | 1 | 2 | 3;
  onToggleView: () => void;
  onGoAbout: () => void;
  onOpenContact: () => void;
}

export function TopNav({
  hallLabel,
  viewMode,
  inGallery,
  activeChapter,
  onToggleView,
  onGoAbout,
  onOpenContact,
}: TopNavProps) {
  const toggleTitle =
    viewMode === 'ring' ? 'Switch to Folders Archive' : 'Switch to 3D Ring Carousel';

  return (
    <header className="top-nav">
      <div className="top-nav-left">
        <button type="button" className="brand-btn" onClick={onGoAbout}>
          <span className="brand-name">Hawary Archive</span>
          <span className="brand-hall">{hallLabel}</span>
        </button>
      </div>

      <nav className="top-nav-right" aria-label="Portfolio navigation">
        {inGallery && (
          <button
            type="button"
            className="view-toggle-btn"
            onClick={onToggleView}
            aria-label={toggleTitle}
            title={toggleTitle}
          >
            {viewMode === 'ring' ? <IconFolder size={18} /> : <IconRing size={18} />}
          </button>
        )}

        <button
          type="button"
          className={`nav-pill ${activeChapter === 0 ? 'is-active' : ''}`}
          onClick={onGoAbout}
        >
          {activeChapter === 0 && <span className="nav-dot" aria-hidden="true" />}
          <span>About</span>
        </button>

        <button
          type="button"
          className={`nav-pill ${activeChapter === 3 ? 'is-active' : ''}`}
          onClick={onOpenContact}
        >
          {activeChapter === 3 && <span className="nav-dot" aria-hidden="true" />}
          <span>Contact</span>
        </button>
      </nav>
    </header>
  );
}
