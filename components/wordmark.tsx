import { business } from '../content/business';
import { Lark } from './illustrations';
import { SiteLink } from './site-link';

export function Wordmark() {
  const [first, ...rest] = business.wordmark.split('i');
  return <SiteLink href="/" className="wordmark block w-fit" aria-label={`${business.name} home`}>
    {rest.length ? <span aria-hidden="true">{first}<span className="wordmark-i">i<Lark pose="perched" /></span>{rest.join('i')}</span> : business.wordmark}
  </SiteLink>;
}
