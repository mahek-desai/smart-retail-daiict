import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { debounce } from '../hooks.js';
import TextType from './TextType.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function HeroSection({ splashDone = false }) {
  const canvasRef = useRef(null);
  const doorFrameRef = useRef(null);
  const doorLeftRef = useRef(null);
  const doorRightRef = useRef(null);
  const heroContentRef = useRef(null);
  const storeDoorRef = useRef(null);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const { content } = useI18n();

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  // Door sequence — start only after splash has finished
  useEffect(() => {
    if (!splashDone) return;
    let tOpen, tContent, tFade;
    tOpen = setTimeout(() => setDoorsOpen(true), 200);
    tContent = setTimeout(() => setContentVisible(true), 200 + 1400);
    tFade = setTimeout(() => {
      if (storeDoorRef.current) {
        storeDoorRef.current.style.opacity = '0';
        storeDoorRef.current.style.transition = 'opacity 1s 1s ease';
      }
    }, 200 + 1400 + 1400);
    return () => { clearTimeout(tOpen); clearTimeout(tContent); clearTimeout(tFade); };
  }, [splashDone]);

  // Three.js hero canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cleanup = () => {};
    let destroyed = false;

    try {
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(window.innerWidth, window.innerHeight);

        // Handle WebGL context loss gracefully — prevent blank screen crash
        const onContextLost = (e) => {
          e.preventDefault();
          console.warn('WebGL context lost — pausing hero animation');
          stop();
        };
        const onContextRestored = () => {
          console.info('WebGL context restored — resuming hero animation');
          if (!destroyed) animate();
        };
        canvas.addEventListener('webglcontextlost', onContextLost);
        canvas.addEventListener('webglcontextrestored', onContextRestored);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.z = 5;

        const shelfGroup = new THREE.Group();
        const shelfMat = new THREE.MeshBasicMaterial({ color: 0xFF6B35, wireframe: true, transparent: true, opacity: 0.08 });

        for (let i = 0; i < 6; i++) {
          const geo = new THREE.BoxGeometry(8, 0.06, 0.5);
          const mesh = new THREE.Mesh(geo, shelfMat);
          mesh.position.y = (i - 2.5) * 1.2;
          mesh.position.z = -2;
          shelfGroup.add(mesh);
        }

        const prodColors = [0xFF6B35, 0x00D4AA, 0xFFD700, 0x4FACFE, 0x7C3AED, 0xFF4757];
        const products = [];

        // reduce columns slightly to lower GPU cost
        for (let row = 0; row < 6; row++) {
          for (let col = 0; col < 12; col++) {
            if (Math.random() > 0.25) {
              const h = 0.5 + Math.random() * 0.4;
              const geo = new THREE.BoxGeometry(0.35, h, 0.3);
              const mat = new THREE.MeshBasicMaterial({ color: prodColors[Math.floor(Math.random() * prodColors.length)], transparent: true, opacity: 0.05 + Math.random() * 0.06 });
              const mesh = new THREE.Mesh(geo, mat);
              mesh.position.set(-4 + col * 0.52, (row - 2.5) * 1.2 + h / 2 + 0.03, -2 + Math.random() * 0.1);
              mesh.userData.speed = 0.00025 + Math.random() * 0.00035;
              mesh.userData.offset = Math.random() * Math.PI * 2;
              shelfGroup.add(mesh);
              products.push(mesh);
            }
          }
        }
        scene.add(shelfGroup);

        const particleCount = 100; // lower particle count
        const particleGeo = new THREE.BufferGeometry();
        const positions = [];
        for (let i = 0; i < particleCount; i++) {
          positions.push((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 15, (Math.random() - 0.5) * 10 - 3);
        }
        particleGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        scene.add(new THREE.Points(particleGeo, new THREE.PointsMaterial({ color: 0xFF6B35, size: 0.04, transparent: true, opacity: 0.3 })));

        let t = 0, rafId = null;
        let isAnimating = false;

        const animate = () => {
          if (isAnimating || destroyed) return; // avoid double-start
          isAnimating = true;
          const frame = () => {
            if (destroyed) return;
            t += 0.005;
            shelfGroup.rotation.y = Math.sin(t * 0.3) * 0.05;
            shelfGroup.position.y = Math.sin(t * 0.5) * 0.1;
            products.forEach(p => { p.position.y += Math.sin(t + p.userData.offset) * p.userData.speed; });
            try {
              renderer.render(scene, camera);
            } catch (e) {
              // If render fails (context lost), stop gracefully
              stop();
              return;
            }
            rafId = requestAnimationFrame(frame);
          };
          frame();
        };

        const stop = () => {
          isAnimating = false;
          if (rafId) cancelAnimationFrame(rafId);
          rafId = null;
        };

        // Pause/resume based on visibility to save CPU when user scrolls away
        const heroEl = document.getElementById('hero');
        let visObserver = null;
        if (heroEl) {
          visObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                if (!rafId && !destroyed) animate();
              } else {
                stop();
              }
            });
          }, { threshold: 0.05 });
          visObserver.observe(heroEl);
        }

        // Start immediately if hero is visible
        if (!heroEl || (heroEl && heroEl.getBoundingClientRect().top < window.innerHeight)) animate();

        const onResize = debounce(() => {
          if (destroyed) return;
          renderer.setSize(window.innerWidth, window.innerHeight);
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
        }, 250);
        window.addEventListener('resize', onResize);

        cleanup = () => {
          destroyed = true;
          stop();
          window.removeEventListener('resize', onResize);
          canvas.removeEventListener('webglcontextlost', onContextLost);
          canvas.removeEventListener('webglcontextrestored', onContextRestored);
          // Dispose all geometries and materials to free GPU memory
          scene.traverse((obj) => {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
              if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
              else obj.material.dispose();
            }
          });
          renderer.dispose();
          if (visObserver) visObserver.disconnect();
        };
    } catch(e) { console.error('Three.js error:', e); }

    return () => cleanup();
  }, []);

  return (
    <section id="hero">
      <canvas ref={canvasRef} id="hero-canvas" />
      <div className="hero-overlay" />

      <div className="store-door-container" ref={storeDoorRef}>
        <div className={`door-frame ${doorsOpen ? 'doors-open' : ''}`} ref={doorFrameRef}>
          <div className="door-light-beam" />
          <div style={{ display: 'flex', height: '100%' }}>
            <div className={`door-left ${doorsOpen ? 'open' : ''}`} ref={doorLeftRef}>
              <div className="door-glass" />
              <div className="door-handle" style={{ right: '12px' }} />
            </div>
            <div className={`door-right ${doorsOpen ? 'open' : ''}`} ref={doorRightRef}>
              <div className="door-glass" />
              <div className="door-handle" style={{ left: '12px', right: 'auto' }} />
            </div>
          </div>
          <div className="store-label">{content.hero.doorLabel}</div>
        </div>
      </div>

      <div className={`hero-content ${contentVisible ? 'visible' : ''}`} ref={heroContentRef}>
        <div className="hero-badge">
          <span className="badge-dot" />
          {content.hero.badge}
        </div>
        <h1 className="hero-title">
          <TextType
            text={content.hero.slides}
            highlightWords={content.hero.highlights}
            typingSpeed={120}
            deletingSpeed={50}
            pauseDuration={3500}
            showCursor
            cursorCharacter="_"
            cursorBlinkDuration={0.5}
            loop
          />
        </h1>
        <p className="hero-sub">
          {content.hero.subtitle}
        </p>
        <div className="hero-ctas">
          <button className="btn-primary" onClick={() => scrollTo('dashboard')}>{content.hero.primaryCta}</button>
          <button className="btn-secondary" onClick={() => scrollTo('pipeline')}>{content.hero.secondaryCta}</button>
        </div>
        <div className="hero-stats">
          {content.hero.stats.map((stat) => (
            <div className="hero-stat-item" key={stat.label}>
              <div className="hero-stat-num">{stat.value}</div>
              <div className="hero-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-line" />
      </div>
    </section>
  );
}
