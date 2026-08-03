import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkSection from './components/WorkSection';
import ProjectDetail from './components/ProjectDetail';
import MoreWork from './components/MoreWork';
import Info from './components/Info';
import Contact from './components/Contact';
import { featuredProjects } from './data/mockData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('hero');
  const [lenisInstance, setLenisInstance] = useState(null);

  useEffect(() => {
    // Initialize Lenis Smooth Scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    setLenisInstance(lenis);

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Watch scroll position to update active navbar link
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const height = window.innerHeight;

      if (scrollY < height - 120) {
        setActiveTab('hero');
      } else if (scrollY >= height - 120 && scrollY < height + 800) {
        setActiveTab('work');
      } else if (scrollY >= height + 800 && scrollY < height + 1600) {
        setActiveTab('more-work');
      } else if (scrollY >= height + 1600 && scrollY < height + 2400) {
        setActiveTab('info');
      } else {
        setActiveTab('contact');
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavigation = (tab) => {
    if (!lenisInstance) return;

    if (tab === 'hero') {
      lenisInstance.scrollTo(0);
    } else {
      const target = document.getElementById(tab);
      if (target) {
        lenisInstance.scrollTo(target, { offset: -80 });
      }
    }
    setActiveTab(tab);
  };

  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIndex = featuredProjects.findIndex(p => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % featuredProjects.length;
    setSelectedProject(featuredProjects[nextIndex]);
  };

  return (
    <>
      {/* Cinematic animated Loading intro screen */}
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <div className="portfolio-app" style={{ position: 'relative' }}>
          {/* Hardware-accelerated film grain overlay */}
          <div className="film-grain" />

          {/* Premium Custom lag Cursor */}
          <CustomCursor />

          {/* Persistent Navbar */}
          <Navbar onNavigate={handleNavigation} activeTab={activeTab} />

          {/* Hero Live Video section */}
          <Hero onScrollDown={() => handleNavigation('work')} />

          {/* Selected Work section */}
          <WorkSection onSelectProject={setSelectedProject} />

          {/* Archive / More Work section */}
          <MoreWork />

          {/* Biography section */}
          <Info />

          {/* Contact section */}
          <Contact onBackToTop={() => handleNavigation('hero')} />

          {/* Full Screen Project Detail overlay view */}
          {selectedProject && (
            <ProjectDetail
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
              onNextProject={handleNextProject}
            />
          )}
        </div>
      )}
    </>
  );
}
