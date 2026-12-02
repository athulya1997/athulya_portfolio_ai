import React, { useEffect, useState } from 'react';
import { portfolioData } from './data/portfolioData';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import LatestWorks from './components/LatestWorks';
import FreelanceWork from './components/FreelanceWork';
import Clients from './components/Clients';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { LightboxModal, CvModal } from './components/Modals';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [cvOpen, setCvOpen] = useState(false);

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

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    document.title = profile.siteTitle;
  }, [profile.siteTitle]);

  return (
    <>
      <Header
        profile={profile}
        navLinks={navLinks}
        drawerOpen={drawerOpen}
        onOpenDrawer={() => setDrawerOpen(true)}
        onCloseDrawer={() => setDrawerOpen(false)}
      />

      <main id="top">
        <Hero profile={profile} serviceTags={serviceTags} />

        <div className="container">
          <div className="section-divider-wrap">
            <hr className="section-divider-line" />
          </div>
        </div>

        <About profile={profile} onOpenCv={() => setCvOpen(true)} />
        <Skills skills={skills} backgroundImage={profile.skillsBg} />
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
    </>
  );
}
