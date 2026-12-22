import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLOATING_CARDS, PROJECTS } from '../data/projects';
import { AtmosphereCanvas, type LampTarget } from './AtmosphereCanvas';
import { ContactSanctum } from './ContactSanctum';
import { FoldersArchive } from './FoldersArchive';
import { IconArrowDown } from './Icons';
import { RingCarousel3D } from './RingCarousel3D';
import { SkillsOrrery } from './SkillsOrrery';
import type { GalleryViewMode } from './TopNav';

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_LABELS = ['Profile', 'Skills', '3D Gallery', 'Contact'] as const;

interface ScrollExhibitionProps {
  viewMode: GalleryViewMode;
  inGallery: boolean;
  activeProjectIndex: number;
  onPhaseChange: (inGallery: boolean, label: string, chapterIdx: 0 | 1 | 2 | 3) => void;
  onActiveProjectChange: (idx: number) => void;
  onEnterGallery: () => void;
  onJumpChapter: (chapter: 0 | 1 | 2 | 3) => void;
  onOpenContact: () => void;
  onOpenProject: (idx: number) => void;
  onOpenSkill: (idx: number) => void;
}

export function ScrollExhibition({
  viewMode,
  inGallery,
  activeProjectIndex,
  onPhaseChange,
  onActiveProjectChange,
  onEnterGallery,
  onJumpChapter,
  onOpenContact,
  onOpenProject,
  onOpenSkill,
}: ScrollExhibitionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLButtonElement>(null);
  const lampRigRef = useRef<HTMLDivElement>(null);
  const floatLayerRef = useRef<HTMLDivElement>(null);
  const skillsStageRef = useRef<HTMLDivElement>(null);
  const hallRef = useRef<HTMLDivElement>(null);
  const contactStageRef = useRef<HTMLDivElement>(null);
  const folderStageRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef(0);
  const galleryProgressRef = useRef(0);
  const lampTargetRef = useRef<LampTarget>({ xNorm: 0, aimXNorm: 0, intensity: 1 });
  const viewModeRef = useRef(viewMode);
  viewModeRef.current = viewMode;

  const syncFolderStage = (p: number) => {
    const el = folderStageRef.current;
    if (!el) return;
    const raw = Math.min(1, Math.max(0, (p - 0.56) / 0.12));
    const eased = raw * raw * (3 - 2 * raw);
    el.style.opacity = eased.toFixed(3);
    el.style.transform = `translate3d(0, ${((1 - eased) * 48).toFixed(1)}px, 0) scale(${(
      0.96 +
      eased * 0.04
    ).toFixed(4)})`;
    el.style.visibility = eased > 0.005 ? 'visible' : 'hidden';
  };

  useEffect(() => {
    if (viewMode === 'folders') {
      syncFolderStage(progressRef.current);
    }
  }, [viewMode]);

  const [chapterIdx, setChapterIdx] = useState<0 | 1 | 2 | 3>(0);
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const [landingVisible, setLandingVisible] = useState(true);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [hallVisible, setHallVisible] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  // Narrative Overhead Spotlight: same physical track lamp moves, aims, and dims per Hall
  useEffect(() => {
    let target: LampTarget = { xNorm: 0, aimXNorm: 0, intensity: 1 };
    if (chapterIdx === 1) {
      const ang = (activeSkillIdx / 6) * Math.PI * 2 - Math.PI / 2;
      target = {
        xNorm: -0.14 + Math.cos(ang) * 0.04,
        aimXNorm: -0.18 + Math.cos(ang) * 0.08,
        intensity: 0.96,
      };
    } else if (chapterIdx === 2) {
      target =
        viewMode === 'folders'
          ? { xNorm: 0.14, aimXNorm: 0.18, intensity: 1.02 }
          : { xNorm: 0, aimXNorm: 0, intensity: 1.08 };
    } else if (chapterIdx === 3) {
      target = { xNorm: 0, aimXNorm: 0, intensity: 0.58 };
    }

    lampTargetRef.current = target;
    if (lampRigRef.current) {
      lampRigRef.current.style.setProperty('--lamp-x', `${(target.xNorm * 100).toFixed(2)}vw`);
      lampRigRef.current.style.setProperty(
        '--lamp-rot',
        `${((target.xNorm - target.aimXNorm) * 42).toFixed(2)}deg`
      );
      lampRigRef.current.style.setProperty('--lamp-dim', target.intensity.toFixed(2));
    }
  }, [chapterIdx, viewMode, activeSkillIdx]);

  const activeAccent = PROJECTS[activeProjectIndex]?.accent ?? '#E9C27A';
  const landingActive = chapterIdx === 0;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const s = Math.min(1, vw / 1380, vh / 860);

      const cards = gsap.utils.toArray<HTMLElement>('.float-card');
      cards.forEach((el, idx) => {
        const spec = FLOATING_CARDS[idx];
        gsap.set(el, {
          xPercent: -50,
          yPercent: -50,
          x: spec.lx * s,
          y: spec.ly * s,
          rotationZ: spec.lrot,
          rotationX: 0,
          rotationY: 0,
          scale: Math.max(0.74, s),
          opacity: spec.opacity,
          zIndex: spec.cz,
        });
      });

      gsap.set(lampRigRef.current, {
        y: 0,
        scale: 1,
        opacity: 1,
      });
      gsap.set(skillsStageRef.current, {
        opacity: 0,
        scale: 0.48,
        rotationZ: -22,
        rotationX: 16,
        y: 0,
        filter: 'blur(10px)',
        transformPerspective: 1200,
        transformOrigin: '50% 50%',
      });
      gsap.set(hallRef.current, {
        opacity: 0,
      });
      gsap.set(contactStageRef.current, {
        yPercent: 100,
        opacity: 1,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.0,
          onUpdate: (self) => {
            const p = self.progress;
            progressRef.current = p;
            // Preserve the exact 0 -> 1 curve for Chapter II -> III miniature 6-laptop ring rise & expand
            galleryProgressRef.current = Math.min(1, p / 0.72);

            setLandingVisible(p <= 0.22);
            setSkillsVisible(p >= 0.08 && p <= 0.61);
            setHallVisible(p >= 0.32 && p <= 0.99);
            setContactVisible(p >= 0.77);

            if (railFillRef.current) {
              railFillRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
            }

            syncFolderStage(p);

            if (p >= 0.88) {
              setChapterIdx(3);
              onPhaseChange(false, 'HALL IV · DISPATCH', 3);
            } else if (p >= 0.58) {
              setChapterIdx(2);
              onPhaseChange(
                true,
                viewModeRef.current === 'ring'
                  ? 'HALL III · 3D RING'
                  : 'HALL III · ARCHIVE CABINET',
                2
              );
            } else if (p >= 0.17) {
              setChapterIdx(1);
              onPhaseChange(false, 'HALL II · SKILLS ORRERY', 1);
            } else {
              setChapterIdx(0);
              onPhaseChange(false, 'HALL I · PROFILE', 0);
            }
          },
        },
      });

      // Phase 1 -> 2 (0.0 -> 0.29): Z-Axis Warp Fly-Through & Astrolabe Unfold
      tl.to(
        [archRef.current, portraitRef.current, footerRef.current, cueRef.current],
        {
          scale: 1.55,
          opacity: 0,
          filter: 'blur(10px)',
          ease: 'power2.in',
          duration: 0.19,
        },
        0
      );

      cards.forEach((el, idx) => {
        const spec = FLOATING_CARDS[idx];
        tl.to(
          el,
          {
            x: spec.lx * 2.35 * s,
            y: spec.ly * 2.15 * s,
            rotationZ: spec.lrot * 3,
            scale: 1.95,
            opacity: 0,
            filter: 'blur(8px)',
            ease: 'power2.in',
            duration: 0.2,
          },
          0
        );
      });

      tl.to(
        skillsStageRef.current,
        {
          opacity: 1,
          scale: 1,
          rotationZ: 0,
          rotationX: 0,
          filter: 'blur(0px)',
          ease: 'power3.out',
          duration: 0.22,
        },
        0.07
      );

      // Phase 2 -> 3 (0.33 -> 0.65): Keep hallRef full viewport (opacity only) so no spotlight box gets cropped
      // Compact 6-project miniature 3D ring rises smoothly from bottom-center -> dead-center -> expands in RingCarousel3D
      tl.to(
        hallRef.current,
        {
          opacity: 1,
          ease: 'power2.out',
          duration: 0.07,
        },
        0.33
      );

      tl.to(
        skillsStageRef.current,
        {
          opacity: 0,
          scale: 0.94,
          filter: 'blur(8px)',
          ease: 'power2.inOut',
          duration: 0.12,
        },
        0.46
      );

      // Phase 3 -> 4 (0.78 -> 0.98): Natural 1:1 vertical slide-scroll into Chapter IV Contact Sanctum
      tl.to(
        hallRef.current,
        {
          yPercent: -100,
          ease: 'none',
          duration: 0.2,
        },
        0.78
      );

      tl.to(
        contactStageRef.current,
        {
          yPercent: 0,
          ease: 'none',
          duration: 0.2,
        },
        0.78
      );
    }, trackRef);

    return () => ctx.revert();
  }, [onPhaseChange]);

  // 3D depth parallax on portrait vitrine & floating constellation in Landing
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onMove = (e: PointerEvent) => {
      if (progressRef.current > 0.14) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      if (portraitRef.current) {
        gsap.to(portraitRef.current, {
          x: nx * -10,
          y: ny * -8,
          rotationY: nx * 5.5,
          rotationX: ny * -4.5,
          transformPerspective: 1200,
          duration: 0.85,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
      if (floatLayerRef.current) {
        gsap.to(floatLayerRef.current, {
          x: nx * 18,
          y: ny * 12,
          rotationY: nx * 2.5,
          duration: 0.95,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div ref={trackRef} className="exhibition-scroll-track">
      <div className="exhibition-viewport">
        {/* Photorealistic Feathered 3D Lighting + Subtle Fine Dust */}
        <AtmosphereCanvas
          accentColor={activeAccent}
          inGallery={inGallery}
          scrollProgressRef={progressRef}
          lampTargetRef={lampTargetRef}
        />

        {/* Realistic 3D Studio Track Spotlight Fixture */}
        <div ref={lampRigRef} className="studio-light-rig" aria-hidden="true">
          <div className="track-rail" />
          <div className="lamp-assembly">
            <div className="lamp-mount" />
            <div className="lamp-yoke" />
            <div className="lamp-barrel">
              <div className="lamp-fins" />
              <div className="lamp-bezel">
                <div className="lamp-lens-core" />
              </div>
            </div>
            <div className="lamp-flare" />
          </div>
        </div>

        {/* Landing Architecture */}
        <div
          ref={archRef}
          className="landing-architecture"
          style={{ visibility: landingVisible ? 'visible' : 'hidden' }}
          aria-hidden="true"
        >
          <div className="wall-mold-top" />
          <div className="wall-dado-line" />
          <div className="floor-plane" />
          <div className="arch-alcove">
            <div className="arch-inner-trim" />
          </div>
          <div className="back-display-word">HAWARY</div>
        </div>

        {/* Prominent Centered Portrait & Hero Identity */}
        <div
          className="portrait-stage"
          style={{
            visibility: landingVisible ? 'visible' : 'hidden',
            pointerEvents: landingActive ? 'auto' : 'none',
          }}
        >
          <div ref={portraitRef} className="artist-vitrine">
            <div className="vitrine-halo" aria-hidden="true" />
            <div className="vitrine-mat">
              <div className="vitrine-spotlight-wash" aria-hidden="true" />
              <img src="/assets/hawary-portrait.png" alt="Muhammad Hawary portrait" />
              <div className="vitrine-depth-fade" aria-hidden="true" />
              <div className="vitrine-sheen" />
            </div>
            <div className="vitrine-placard">
              <span>HALL I · CURATED BY MUHAMMAD HAWARY</span>
              <span className="vitrine-placard-year">ARCHIVE</span>
            </div>
          </div>

          <div
            ref={footerRef}
            className="landing-hero-footer"
            style={{ pointerEvents: landingActive ? 'auto' : 'none' }}
          >
            <h1 className="landing-name">MUHAMMAD HAWARY</h1>
            <p className="landing-role">Creative Developer &amp; 3D Interaction Designer</p>
            <p className="landing-bio">
              Merancang pengalaman web 3D taktil &amp; sistem desain arsitektural · Indonesia
            </p>
            <div className="landing-cta-row">
              <button type="button" className="cta-primary" onClick={onEnterGallery}>
                <span>Enter 3D Gallery</span>
                <IconArrowDown size={13} />
              </button>
              <button type="button" className="cta-secondary" onClick={onOpenContact}>
                <span>Contact</span>
              </button>
            </div>
          </div>
        </div>

        {/* Chapter I: 12 Living 3D Floating Cards (warp outward radially in Phase 1->2) */}
        <div
          ref={floatLayerRef}
          className="float-layer"
          style={{
            pointerEvents: 'none',
            visibility: landingVisible ? 'visible' : 'hidden',
          }}
        >
          {FLOATING_CARDS.map((card) => {
            const clickable =
              chapterIdx === 0 && card.kind === 'project' && card.projectIndex !== undefined;

            return (
              <div
                key={card.key}
                className="float-card"
                style={{
                  width: card.w,
                  height: card.h,
                  filter: card.blur ? `blur(${card.blur}px)` : undefined,
                  pointerEvents: clickable ? 'auto' : 'none',
                }}
              >
                <div
                  className={`float-card-bob ${clickable ? 'is-project' : ''}`}
                  style={
                    {
                      '--bob-dur': `${card.bobDur}s`,
                      '--bob-delay': `${card.bobDelay}s`,
                      '--bob-x': `${card.bobX}px`,
                      '--bob-y': `${card.bobY}px`,
                      '--bob-rot': `${card.bobRot}deg`,
                    } as React.CSSProperties
                  }
                  onClick={clickable ? () => onOpenProject(card.projectIndex!) : undefined}
                  role={clickable ? 'button' : undefined}
                  tabIndex={clickable ? 0 : undefined}
                  aria-label={clickable ? `View ${card.title ?? 'project'} details` : undefined}
                  onKeyDown={
                    clickable
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onOpenProject(card.projectIndex!);
                          }
                        }
                      : undefined
                  }
                >
                  <div className="float-card-media">
                    {card.image ? (
                      <img src={card.image} alt={card.title ?? 'Portfolio archive card'} />
                    ) : (
                      <div className="sat-motif">
                        {card.motif === 'ring' && <div className="sat-motif-ring" />}
                        {card.motif === 'glyph' && <span className="sat-motif-glyph">Aa</span>}
                        {card.motif === 'bars' && (
                          <div className="sat-motif-bars">
                            <span />
                            <span />
                          </div>
                        )}
                        {card.motif === 'prism' && (
                          <svg width="34" height="30" viewBox="0 0 40 34" fill="none">
                            <path
                              d="M20 2L38 32H2L20 2Z"
                              stroke="#E9C27A"
                              strokeOpacity="0.8"
                              strokeWidth="1.4"
                            />
                          </svg>
                        )}
                        {card.motif === 'code' && (
                          <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
                            <polyline
                              points="10 6 4 12 10 18"
                              stroke="#E9C27A"
                              strokeOpacity="0.85"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <polyline
                              points="22 6 28 12 22 18"
                              stroke="#E9C27A"
                              strokeOpacity="0.85"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <line
                              x1="18.5"
                              y1="4.5"
                              x2="13.5"
                              y2="19.5"
                              stroke="#FAF5EC"
                              strokeOpacity="0.72"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                        {card.motif === 'grid' && (
                          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                            <rect
                              x="3"
                              y="3"
                              width="9"
                              height="9"
                              rx="2.5"
                              stroke="#E9C27A"
                              strokeOpacity="0.85"
                              strokeWidth="1.5"
                            />
                            <rect
                              x="16"
                              y="3"
                              width="9"
                              height="9"
                              rx="2.5"
                              stroke="#FAF5EC"
                              strokeOpacity="0.65"
                              strokeWidth="1.5"
                            />
                            <rect
                              x="3"
                              y="16"
                              width="9"
                              height="9"
                              rx="2.5"
                              stroke="#FAF5EC"
                              strokeOpacity="0.65"
                              strokeWidth="1.5"
                            />
                            <rect
                              x="16"
                              y="16"
                              width="9"
                              height="9"
                              rx="2.5"
                              stroke="#E9C27A"
                              strokeOpacity="0.85"
                              strokeWidth="1.5"
                            />
                          </svg>
                        )}
                      </div>
                    )}
                  </div>
                  {card.title && <div className="float-card-bar">{card.title}</div>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Chapter II: Interactive 3D Museum Horological Astrolabe / Skills Orrery */}
        <div
          ref={skillsStageRef}
          className="skills-orrery-wrapper"
          style={{
            visibility: skillsVisible ? 'visible' : 'hidden',
            pointerEvents: chapterIdx === 1 ? 'auto' : 'none',
          }}
        >
          <SkillsOrrery
            active={chapterIdx === 1}
            visible={skillsVisible}
            onOpenSkill={onOpenSkill}
            onActiveSkillChange={setActiveSkillIdx}
          />
        </div>

        {/* Interactive Exhibition Hall (3D Ring Carousel OR Effortless 3D Archive Cabinet) */}
        <div
          ref={hallRef}
          className="gallery-hall-wrapper"
          style={{
            pointerEvents: inGallery ? 'auto' : 'none',
            visibility: hallVisible ? 'visible' : 'hidden',
          }}
        >
          {viewMode === 'ring' ? (
            <RingCarousel3D
              interactive={inGallery}
              scrollSweepProgressRef={galleryProgressRef}
              activeProjectIndex={activeProjectIndex}
              onActiveProjectChange={onActiveProjectChange}
              onOpenProject={onOpenProject}
            />
          ) : (
            <div
              ref={folderStageRef}
              style={{ width: '100%', height: '100%', willChange: 'transform, opacity' }}
            >
              <FoldersArchive onOpenProject={onOpenProject} />
            </div>
          )}
        </div>

        {/* Chapter IV: Brass Armillary Contact Sanctum */}
        <div
          ref={contactStageRef}
          className="contact-sanctum-wrapper"
          style={{
            visibility: contactVisible ? 'visible' : 'hidden',
            pointerEvents: chapterIdx === 3 ? 'auto' : 'none',
          }}
        >
          <ContactSanctum
            active={chapterIdx === 3}
            visible={contactVisible}
            onReturnTop={() => onJumpChapter(0)}
          />
        </div>

        {/* Right-Edge Interactive Storytelling Chapter Rail & Live Progress Guide */}
        <nav className="chapter-rail" aria-label="Exhibition chapters">
          <button
            type="button"
            className="chapter-arrow-btn"
            aria-label="Previous Hall"
            title="Previous Hall (PageUp)"
            disabled={chapterIdx === 0}
            onClick={() => onJumpChapter(Math.max(0, chapterIdx - 1) as 0 | 1 | 2 | 3)}
          >
            ↑
          </button>

          <div className="chapter-rail-steps">
            <div className="chapter-rail-track" aria-hidden="true">
              <div ref={railFillRef} className="chapter-rail-fill" />
            </div>
            {['I', 'II', 'III', 'IV'].map((roman, idx) => (
              <button
                key={roman}
                type="button"
                className={`chapter-step ${chapterIdx === idx ? 'is-active' : ''}`}
                aria-label={`Jump to ${CHAPTER_LABELS[idx]}`}
                title={CHAPTER_LABELS[idx]}
                onClick={() => onJumpChapter(idx as 0 | 1 | 2 | 3)}
              >
                <span className="chapter-name">{CHAPTER_LABELS[idx]}</span>
                <span className="chapter-roman">{roman}</span>
                <span className="chapter-pip" />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="chapter-arrow-btn"
            aria-label="Next Hall"
            title="Next Hall (PageDown)"
            disabled={chapterIdx === 3}
            onClick={() => onJumpChapter(Math.min(3, chapterIdx + 1) as 0 | 1 | 2 | 3)}
          >
            ↓
          </button>
        </nav>

        {/* Bottom Scroll Cue */}
        <button
          ref={cueRef}
          type="button"
          className="scroll-cue-pill"
          style={{ pointerEvents: landingActive ? 'auto' : 'none' }}
          onClick={onEnterGallery}
        >
          <IconArrowDown size={12} />
          <span>SCROLL OR CLICK TO ENTER 3D GALLERY</span>
        </button>

        {/* Ambient Grain & Vignette */}
        <div className="museum-vignette" aria-hidden="true" />
        <div className="museum-grain" aria-hidden="true" />
      </div>
    </div>
  );
}
