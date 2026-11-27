import type { ReactNode } from 'react';
import { Icon } from './illustrations';
import { SiteLink } from './site-link';

type Copy = { children: ReactNode };

export function SectionTitle({ children }: Copy) {
  return <h2 className="section-title">{children}</h2>;
}

export function SubTitle({ children }: Copy) {
  return <h3 className="sub-title">{children}</h3>;
}

export function Lead({ children }: Copy) {
  return <p className="mt-4 max-w-[42rem] text-lg text-muted">{children}</p>;
}

export function CallLink({ children }: Copy) {
  return <SiteLink href="/contact/" className="button">{children}</SiteLink>;
}

export function CheckList({ children }: Copy) {
  return <ul className="check-list">{children}</ul>;
}

export function CheckItem({ children }: Copy) {
  return <li><Icon kind="note" /><span>{children}</span></li>;
}
