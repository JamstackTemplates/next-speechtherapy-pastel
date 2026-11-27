import { Lark } from './illustrations';
import { SiteLink } from './site-link';

const links = [
  ['/ages/', 'Ages we see'],
  ['/assessments/', 'Assessments'],
  ['/referrals/', 'Referrals'],
  ['/contact/', 'Contact'],
] as const;

export function SiteNav({ stave = false, className = '' }: { stave?: boolean; className?: string }) {
  return <ul className={`${stave ? 'header-nav' : ''} ${className}`}>
    {links.map(([href, label]) => <li key={href} className="nav-item">
      <SiteLink href={href} markCurrent="page">{label}</SiteLink>
      {stave && <Lark className="nav-lark" pose="hopping" />}
    </li>)}
  </ul>;
}
