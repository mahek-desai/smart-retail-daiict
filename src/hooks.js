import { useEffect, useRef } from 'react';

/**
 * Runs an IntersectionObserver that adds 'revealed' class when in view.
 * Pass a CSS selector string to watch, or call the returned ref on a container.
 */
export function useScrollReveal(selector = '.reveal, .reveal-left, .reveal-right, .reveal-scale') {
  useEffect(() => {
    const observed = new WeakSet();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const observeAll = () => {
      document.querySelectorAll(selector).forEach((el) => {
        if (!observed.has(el)) {
          observer.observe(el);
          observed.add(el);
        }
      });
    };

    // Small delay so initial DOM has rendered
    const tid = setTimeout(observeAll, 50);

    // Language/theme/content switches can remount nodes; observe new ones automatically.
    const mutationObserver = new MutationObserver(() => {
      observeAll();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(tid);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [selector]);
}

/** Animate a number counter from 0 → target over `duration` ms */
export function animateCounter(el, target, display, duration = 2000) {
  if (!el) return;
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = display(eased * target);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = display(target);
  };
  requestAnimationFrame(step);
}

/** Debounce helper */
export const debounce = (fn, delay = 250) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
};
