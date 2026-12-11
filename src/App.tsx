import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import CoreProjects from './components/CoreProjects';
import LatestNews from './components/LatestNews';
import BookCTA from './components/BookCTA';
import DonationCTA from './components/DonationCTA';
import Footer from './components/Footer';
import { supabase } from './utils/supabaseClient';
import FloatingContact from './components/FloatingContact';

// Sub-pages & Admin Lazy Imports (Code Splitting for faster initial load)
const AdminPanel = lazy(() => import('./components/AdminPanel'));
const AboutAssociation = lazy(() => import('./pages/AboutAssociation'));
const AboutBoard = lazy(() => import('./pages/AboutBoard'));
const AboutTeam = lazy(() => import('./pages/AboutTeam'));
const AboutDisclosures = lazy(() => import('./pages/AboutDisclosures'));
const FutureAcademy = lazy(() => import('./pages/FutureAcademy'));
const GoldenConstant = lazy(() => import('./pages/GoldenConstant'));
const GoodnessLiteracy = lazy(() => import('./pages/GoodnessLiteracy'));
const AnnualConcert = lazy(() => import('./pages/AnnualConcert'));
const PublicationsPage = lazy(() => import('./pages/PublicationsPage'));
const SocialSharePage = lazy(() => import('./pages/SocialSharePage'));
const ShopPage = lazy(() => import('./pages/ShopPage'));
const DonatePage = lazy(() => import('./pages/DonatePage'));

function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    let sessionId = sessionStorage.getItem('visitor_session_id');
    if (!sessionId) {
      sessionId = 'sess_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now();
      sessionStorage.setItem('visitor_session_id', sessionId);
    }

    const logPageVisit = async () => {
      try {
        const path = location.pathname + (window.location.hash || '');
        const referrer = document.referrer || null;
        const userAgent = navigator.userAgent;

        await supabase.from('visitor_logs').insert({
          session_id: sessionId,
          path: path,
          referrer: referrer,
          user_agent: userAgent
        });
      } catch (error) {
        console.error('Visitor logging failed:', error);
      }
    };

    logPageVisit();
  }, [location.pathname]);

  useEffect(() => {
    const handleHashChange = async () => {
      const sessionId = sessionStorage.getItem('visitor_session_id');
      if (!sessionId) return;
      try {
        const path = location.pathname + (window.location.hash || '');
        await supabase.from('visitor_logs').insert({
          session_id: sessionId,
          path: path,
          referrer: document.referrer || null,
          user_agent: navigator.userAgent
        });
      } catch (error) {
        console.error('Hash logging failed:', error);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [location.pathname]);

  return null;
}

function MainPortal() {
  const [activeSection, setActiveSection] = useState('hero');

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      // Smooth scroll to the target section
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll Spy to update active section in Navbar
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120; // offset for nav height
      const sections = ['hero', 'news', 'projects', 'publications', 'donate'];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle initial hash scrolling on mount (e.g. #news, #publications, #donate)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setActiveSection(targetId);
        }
      }, 300);
    }
  }, []);

  return (
    <div className="min-h-screen bg-brand-navy-dark text-slate-100 flex flex-col justify-between selection:bg-brand-amber selection:text-brand-navy">
      <Navbar activeSection={activeSection} />
      
      <main className="flex-grow">
        {/* Hero Slider Section */}
        <section id="hero" className="w-full">
          <HeroSlider onCtaClick={handleNavigate} />
        </section>

        {/* Latest News & Tabs Filter Section */}
        <section id="news" className="w-full">
          <LatestNews />
        </section>

        {/* Storytelling & Core Projects Section */}
        <section id="projects" className="w-full">
          <CoreProjects onCtaClick={handleNavigate} />
        </section>

        {/* Ebook Publication 3D Mockup CTA Section */}
        <section id="publications" className="w-full">
          <BookCTA />
        </section>

        {/* Laurel Membership Donation Section */}
        <section id="donate" className="w-full">
          <DonationCTA />
        </section>
      </main>

      <Footer onNavigate={handleNavigate} />
      <FloatingContact />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AnalyticsTracker />
      <Suspense fallback={<div className="min-h-screen bg-brand-navy-dark" />}>
        <Routes>
          {/* Main Portal Landing Page */}
          <Route path="/" element={<MainPortal />} />
          
          {/* 關於我們 */}
          <Route path="/about/association" element={<AboutAssociation />} />
          <Route path="/about/board" element={<AboutBoard />} />
          <Route path="/about/team" element={<AboutTeam />} />
          <Route path="/about/disclosures" element={<AboutDisclosures />} />

          {/* 服務專案 */}
          <Route path="/projects/future-academy" element={<FutureAcademy />} />
          <Route path="/projects/golden-constant" element={<GoldenConstant />} />
          <Route path="/projects/goodness-literacy" element={<GoodnessLiteracy />} />
          <Route path="/projects/concert" element={<AnnualConcert />} />

          {/* 出版品 */}
          <Route path="/publications" element={<PublicationsPage />} />

          {/* 社群分享 */}
          <Route path="/social" element={<SocialSharePage />} />

          {/* 商店與支持我們（隱藏） */}
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/donate" element={<DonatePage />} />

          {/* Admin Panel CMS Page */}
          <Route path="/admin" element={<AdminPanel />} />
          
          {/* Fallback redirect */}
          <Route path="*" element={<MainPortal />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
