import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ mx: 0, my: 0, rx: 0, ry: 0 });
  const rafId = useRef(null);
  const isMoving = useRef(false);
  const idleTimer = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMove = (e) => {
      pos.current.mx = e.clientX;
      pos.current.my = e.clientY;
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';

      // Start ring animation loop only when mouse is moving
      if (!isMoving.current) {
        isMoving.current = true;
        startRingAnimation();
      }

      // Auto-stop after 150ms of no movement
      clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => {
        isMoving.current = false;
        // Final sync
        ring.style.left = pos.current.mx + 'px';
        ring.style.top = pos.current.my + 'px';
      }, 150);
    };

    const startRingAnimation = () => {
      const frame = () => {
        if (!isMoving.current) return;
        const { mx, my, rx, ry } = pos.current;
        pos.current.rx = rx + (mx - rx) * 0.15;
        pos.current.ry = ry + (my - ry) * 0.15;
        ring.style.left = pos.current.rx + 'px';
        ring.style.top = pos.current.ry + 'px';
        rafId.current = requestAnimationFrame(frame);
      };
      rafId.current = requestAnimationFrame(frame);
    };

    const expand = () => {
      dot.style.width = '18px'; dot.style.height = '18px';
      ring.style.width = '50px'; ring.style.height = '50px'; ring.style.opacity = '0.3';
    };
    const shrink = () => {
      dot.style.width = '12px'; dot.style.height = '12px';
      ring.style.width = '36px'; ring.style.height = '36px'; ring.style.opacity = '0.5';
    };

    document.addEventListener('mousemove', onMove);

    // Attach hover events via delegation
    const onEnter = (e) => {
      if (e.target.closest('button, a, .feature-card, .kpi-card, .chart-card, .heatmap-container, .inno-card, .tech-pill, .pipeline-step, .tech-stack-card')) expand();
    };
    const onLeave  = (e) => {
      if (e.target.closest('button, a, .feature-card, .kpi-card, .chart-card, .heatmap-container, .inno-card, .tech-pill, .pipeline-step, .tech-stack-card')) shrink();
    };
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
      clearTimeout(idleTimer.current);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={dotRef} />
      <div id="cursor-ring" ref={ringRef} />
    </>
  );
}
