import { useState, useEffect, useCallback } from 'react';
import { useScrollReveal } from './hooks.js';
import { useI18n } from './i18n/I18nProvider.jsx';

import TargetCursor from './components/TargetCursor.jsx';
import SplashScreen from './components/SplashScreen.jsx';
import Aurora from './components/Aurora.jsx';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import FeaturesSection from './components/FeaturesSection.jsx';
import MonitoringSection from './components/MonitoringSection.jsx';
import DashboardSection from './components/DashboardSection.jsx';
import ForecastingSection from './components/ForecastingSection.jsx';
import PipelineSection from './components/PipelineSection.jsx';
import InnovationSection from './components/InnovationSection.jsx';
import FeedbackLoopSection from './components/FeedbackLoopSection.jsx';
import SimulatorSection from './components/SimulatorSection.jsx';
import AnalysisSection from './components/AnalysisSection.jsx';
import StatsSection from './components/StatsSection.jsx';
import TooltipModal from './components/TooltipModal.jsx';
import FloatingAlert from './components/FloatingAlert.jsx';
import Chatbot from './components/Chatbot.jsx';
import SettingsModal from './components/SettingsModal.jsx';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [tooltipKey, setTooltipKey] = useState(null);
  const [splashDone, setSplashDone] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [feedbackDetections, setFeedbackDetections] = useState(null);
  const { content } = useI18n();

  // Attach scroll reveal globally
  useScrollReveal();

  // Scroll progress bar
  useEffect(() => {
    const bar = document.getElementById('progress-bar');
    if (!bar) return;
    const onScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      bar.style.width = total > 0 ? (window.scrollY / total * 100) + '%' : '0%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Theme toggle
  const toggleTheme = useCallback(() => {
    setTheme(t => {
      const next = t === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      return next;
    });
  }, []);

  const openTooltip = useCallback((key) => setTooltipKey(key), []);
  const closeTooltip = useCallback(() => setTooltipKey(null), []);

  return (
    <>
      {/* Global UI chrome */}
      <div id="progress-bar" />
      <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn hoverDuration={0.2} />
      <SplashScreen onDone={() => setSplashDone(true)} />

      {/* Aurora Background — fixed fullscreen behind everything */}
      <div className="aurora-bg-fixed">
        <Aurora
          colorStops={["#c95b2c", "#5227ff", "#c9bc51"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.7}
        />
      </div>

      {/* Top Navbar Navigation */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenSettings={() => setShowSettings(true)} />

      {/* Page sections */}
      <main style={{ paddingTop: '70px' }}>
        <HeroSection splashDone={splashDone} />
        <AnalysisSection onNewDetections={setFeedbackDetections} />
        <FeaturesSection />
        <MonitoringSection />
        <DashboardSection onTooltip={openTooltip} />
        <ForecastingSection />
        <PipelineSection />
        <InnovationSection />
        <FeedbackLoopSection initialDetections={feedbackDetections} />
        <SimulatorSection />
        <StatsSection />

        {/* CTA */}
        <section className="cta-section">
          <div className="cta-bg" />
          <div className="reveal">
            <div className="section-tag" style={{ justifyContent: 'center' }}>{content.app.ctaTag}</div>
            <h2 className="cta-title">{content.app.ctaTitle}</h2>
            <p className="cta-sub">{content.app.ctaSub}</p>
            <div className="hero-ctas">
              <a href="https://github.com/Shrey-Panwala/tic-tech-toe-dau" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: '1.05rem', padding: '16px 40px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                {content.app.ctaSecondary}
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer>
          <div className="footer-logo">{content.nav.logo}</div>
          <div>{content.app.footerLine1}</div>
          <div>{content.app.footerLine2}</div>
        </footer>
      </main>

      {/* Overlays */}
      {tooltipKey && <TooltipModal tooltipKey={tooltipKey} onClose={closeTooltip} />}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      <FloatingAlert />
      <Chatbot />
    </>
  );
}
