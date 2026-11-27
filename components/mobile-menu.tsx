'use client';

import { useRef } from 'react';
import { Icon } from './illustrations';
import { SiteNav } from './site-nav';

export function MobileMenu() {
  const disclosure = useRef<HTMLDetailsElement>(null);
  return <details ref={disclosure} className="mobile-menu relative lg:hidden" onKeyDown={event => {
    if (event.key === 'Escape' && disclosure.current?.open) {
      disclosure.current.open = false;
      disclosure.current.querySelector('summary')?.focus();
    }
  }}>
    <summary className="flex min-h-11 items-center gap-1 rounded-full border border-line px-2.5 text-sm font-bold">
      <Icon kind="menu" /> Menu
    </summary>
    <nav aria-label="Main" className="absolute top-full right-0 z-20 mt-2 w-52 rounded-xl border border-line bg-paper p-4" onClick={event => {
      if (disclosure.current && (event.target as HTMLElement).closest('a')) {
        disclosure.current.open = false;
        disclosure.current.querySelector('summary')?.focus();
      }
    }}>
      <SiteNav stave className="mb-3 grid gap-3" />
    </nav>
  </details>;
}
