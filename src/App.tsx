import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ContactModal } from './components/ContactModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ScrollExhibition } from './components/ScrollExhibition';
import { SkillDetailModal } from './components/SkillDetailModal';
import { TopNav, type GalleryViewMode } from './components/TopNav';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [viewMode, setViewMode] = useState<GalleryViewMode>('ring');
  const [inGallery, setInGallery] = useState(false);
  const [activeChapter, setActiveChapter] = useState<0 | 1 | 2 | 3>(0);
  const [hallLabel, setHallLabel] = useState('HALL I · PROFILE');
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [detailProjectIndex, setDetailProjectIndex] = useState<number | null>(null);
  const [detailSkillIndex, setDetailSkillIndex] = useState<number | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  // Smooth Lenis scrolling synchronized directly with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToChapter = useCallback((chapter: 0 | 1 | 2 | 3) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const target =
      chapter === 0
        ? 0
        : chapter === 1
          ? Math.round(maxScroll * 0.32)
          : chapter === 2
            ? Math.round(maxScroll * 0.72)
            : maxScroll;
    const duration = chapter === 0 ? 1.4 : chapter === 1 ? 1.3 : chapter === 2 ? 1.5 : 1.7;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration });
    } else {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  }, []);

  const scrollToGallery = useCallback(() => scrollToChapter(2), [scrollToChapter]);
  const scrollToAbout = useCallback(() => scrollToChapter(0), [scrollToChapter]);
  const scrollToContact = useCallback(() => scrollToChapter(3), [scrollToChapter]);

  const handleToggleView = useCallback(() => {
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
