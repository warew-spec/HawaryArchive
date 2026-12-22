import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { museumAudio } from './audio/museumAudio';
import { ContactModal } from './components/ContactModal';
import { OpeningCurtain } from './components/OpeningCurtain';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ScrollExhibition } from './components/ScrollExhibition';
import { SkillDetailModal } from './components/SkillDetailModal';
import { TopNav, type GalleryViewMode } from './components/TopNav';

gsap.registerPlugin(ScrollTrigger);

const HALL_STOPS = [0, 0.32, 0.72, 1] as const;

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const modalOpenRef = useRef(false);
  const activeChapterRef = useRef<0 | 1 | 2 | 3>(0);

  const [viewMode, setViewMode] = useState<GalleryViewMode>('ring');
  const [inGallery, setInGallery] = useState(false);
  const [activeChapter, setActiveChapter] = useState<0 | 1 | 2 | 3>(0);
  const [hallLabel, setHallLabel] = useState('HALL I · PROFILE');
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [detailProjectIndex, setDetailProjectIndex] = useState<number | null>(null);
  const [detailSkillIndex, setDetailSkillIndex] = useState<number | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const mountedChapterRef = useRef(false);

  modalOpenRef.current = detailProjectIndex !== null || detailSkillIndex !== null || contactOpen;
  activeChapterRef.current = activeChapter;

  // Smooth Lenis scrolling synchronized directly with GSAP ScrollTrigger + Magnetic Hall Snap Assist
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let snapTimer: number | null = null;
    const clearSnap = () => {
      if (snapTimer !== null) {
        window.clearTimeout(snapTimer);
        snapTimer = null;
      }
    };

    const onUserIntent = () => {
      clearSnap();
      isProgrammaticScrollRef.current = false;
    };

    const handleScroll = () => {
      ScrollTrigger.update();
      clearSnap();

      if (isProgrammaticScrollRef.current || modalOpenRef.current) return;

      snapTimer = window.setTimeout(() => {
        if (isProgrammaticScrollRef.current || modalOpenRef.current) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll <= 0) return;

        const p = window.scrollY / maxScroll;
        let nearest: number = HALL_STOPS[0];
        let minDist = Math.abs(p - nearest);
        for (const stop of HALL_STOPS) {
          const d = Math.abs(p - stop);
          if (d < minDist) {
            minDist = d;
            nearest = stop;
          }
        }

        if (minDist > 0.006) {
          isProgrammaticScrollRef.current = true;
          lenis.scrollTo(Math.round(nearest * maxScroll), {
            duration: 0.75,
            easing: (t) => 1 - Math.pow(1 - t, 3),
            onComplete: () => {
              isProgrammaticScrollRef.current = false;
            },
          });
        }
      }, 220);
    };

    lenis.on('scroll', handleScroll);
    window.addEventListener('wheel', onUserIntent, { passive: true });
    window.addEventListener('touchstart', onUserIntent, { passive: true });

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      clearSnap();
      window.removeEventListener('wheel', onUserIntent);
      window.removeEventListener('touchstart', onUserIntent);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToChapter = useCallback((chapter: 0 | 1 | 2 | 3) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const target = Math.round(maxScroll * HALL_STOPS[chapter]);
    const duration = chapter === 0 ? 1.25 : chapter === 1 ? 1.15 : chapter === 2 ? 1.35 : 1.5;
    if (lenisRef.current) {
      isProgrammaticScrollRef.current = true;
      lenisRef.current.scrollTo(target, {
        duration,
        onComplete: () => {
          isProgrammaticScrollRef.current = false;
        },
      });
    } else {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  }, []);

  // Keyboard PageDown / PageUp stepping between Halls when no modal is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (modalOpenRef.current) return;
      if (e.key === 'PageDown') {
        e.preventDefault();
        scrollToChapter(Math.min(3, activeChapterRef.current + 1) as 0 | 1 | 2 | 3);
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        scrollToChapter(Math.max(0, activeChapterRef.current - 1) as 0 | 1 | 2 | 3);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [scrollToChapter]);

  const scrollToGallery = useCallback(() => scrollToChapter(2), [scrollToChapter]);
  const scrollToAbout = useCallback(() => scrollToChapter(0), [scrollToChapter]);
  const scrollToContact = useCallback(() => scrollToChapter(3), [scrollToChapter]);

  useEffect(() => {
    if (!mountedChapterRef.current) {
      mountedChapterRef.current = true;
      return;
    }
    museumAudio.playChapterSwitch();
  }, [activeChapter]);

  const handleToggleView = useCallback(() => {
    museumAudio.playUiClick();
    setViewMode((prev) => {
      const next = prev === 'ring' ? 'folders' : 'ring';
      if (inGallery) {
        setHallLabel(next === 'ring' ? 'HALL III · 3D RING' : 'HALL III · ARCHIVE CABINET');
      }
      return next;
    });
    if (!inGallery) {
      scrollToGallery();
    }
  }, [inGallery, scrollToGallery]);

  const handlePhaseChange = useCallback(
    (galleryActive: boolean, label: string, chapter: 0 | 1 | 2 | 3) => {
      setInGallery(galleryActive);
      setHallLabel(label);
      setActiveChapter(chapter);
    },
    []
  );

  return (
    <main>
      <OpeningCurtain />
      <TopNav
        hallLabel={hallLabel}
        viewMode={viewMode}
        inGallery={inGallery}
        activeChapter={activeChapter}
        onToggleView={handleToggleView}
        onGoAbout={scrollToAbout}
        onOpenContact={scrollToContact}
      />

      <ScrollExhibition
        viewMode={viewMode}
        inGallery={inGallery}
        activeProjectIndex={activeProjectIndex}
        onPhaseChange={handlePhaseChange}
        onActiveProjectChange={setActiveProjectIndex}
        onEnterGallery={scrollToGallery}
        onJumpChapter={scrollToChapter}
        onOpenContact={scrollToContact}
        onOpenProject={(idx) => setDetailProjectIndex(idx)}
        onOpenSkill={(idx) => setDetailSkillIndex(idx)}
      />

      <ProjectDetailModal
        projectIndex={detailProjectIndex}
        onClose={() => setDetailProjectIndex(null)}
        onSelectIndex={(idx) => setDetailProjectIndex(idx)}
      />

      <SkillDetailModal
        skillIndex={detailSkillIndex}
        onClose={() => setDetailSkillIndex(null)}
        onSelectIndex={(idx) => setDetailSkillIndex(idx)}
        onOpenProject={(idx) => {
          setDetailSkillIndex(null);
          setDetailProjectIndex(idx);
        }}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
  );
}
