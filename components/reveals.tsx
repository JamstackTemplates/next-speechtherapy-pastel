'use client';

import { useEffect } from 'react';

/** Apply short reveals only to items well outside the initial viewport. Static markup stays visible. */
export function Reveals() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.querySelector<HTMLElement>('#main');
    if (!root) return;
    const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        delete element.dataset.pending;
        observer.unobserve(element);
      }
    }, { rootMargin: '140px' });
    root.dataset.revealReady = 'true';
    for (const element of elements) {
      if (element.getBoundingClientRect().top > window.innerHeight + 140) {
        element.dataset.pending = 'true';
        observer.observe(element);
      }
    }
    return () => {
      observer.disconnect();
      delete root.dataset.revealReady;
      elements.forEach(element => delete element.dataset.pending);
    };
  }, []);
  return null;
}
