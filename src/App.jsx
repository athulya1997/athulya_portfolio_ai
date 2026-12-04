import React, { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolioData } from './data/portfolioData';
import { useScrollProgress } from './hooks/useScrollEffects';
import AmbientBackground from './components/AmbientBackground';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import IntroStrip from './components/IntroStrip';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import LatestWorks from './components/LatestWorks';
import FreelanceWork from './components/FreelanceWork';
import Clients from './components/Clients';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { LightboxModal, CvModal } from './components/Modals';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem('athulya-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  const {
    profile,
    navLinks,
    footerLinks,
    serviceTags,
    skills,
    experiences,
    works,
    freelanceCarousel,
    freelanceShowcase,
    clients,
  } = portfolioData;

  const sectionIds = useMemo(() => navLinks.map((link) => link.href), [navLinks]);
  const { progress, activeId } = useScrollProgress(sectionIds);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem('athulya-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    document.title = `${profile.siteTitle} | Website Developer`;
  }, [profile.siteTitle]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <AmbientBackground />
        <CustomCursor />

        <Header
          profile={profile}
          navLinks={navLinks}
          drawerOpen={drawerOpen}
          onOpenDrawer={() => setDrawerOpen(true)}
          onCloseDrawer={() => setDrawerOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          scrollProgress={progress}
          activeNav={activeId}
        />

        <main id="top">
          <Hero profile={profile} onOpenCv={() => setCvOpen(true)} />
          <IntroStrip profile={profile} serviceTags={serviceTags} />
          <About profile={profile} onOpenCv={() => setCvOpen(true)} />
          <Skills skills={skills} />
          <Experience experiences={experiences} />
          <LatestWorks works={works} onSelectWork={setSelectedWork} />
          <FreelanceWork
            carouselItems={freelanceCarousel}
            showcaseItems={freelanceShowcase}
            onSelectWork={setSelectedWork}
          />
          <Clients clients={clients} />
          <Contact profile={profile} />
        </main>

        <Footer profile={profile} footerLinks={footerLinks} />

        <LightboxModal work={selectedWork} onClose={() => setSelectedWork(null)} />
        <CvModal
          open={cvOpen}
          profile={profile}
          skills={skills}
          experiences={experiences}
          onClose={() => setCvOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
