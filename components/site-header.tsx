import { DarkModeToggle } from 'jamstacks';
import { Icon, Lark } from './illustrations';
import { MobileMenu } from './mobile-menu';
import { SiteLink } from './site-link';
import { SiteNav } from './site-nav';
import { Wordmark } from './wordmark';

export function SiteHeader() {
  return <header className="site-header bg-paper">
    <div className="wrap flex min-h-[4.75rem] flex-wrap items-center justify-between gap-x-5 gap-y-2 py-2.5 lg:min-h-[5.5rem]">
      <Wordmark />
      <nav aria-label="Main" className="hidden lg:block">
        <SiteNav stave className="flex items-center gap-7 text-[.99rem]" />
      </nav>
      <div className="flex items-center gap-2.5 sm:gap-4">
        <DarkModeToggle />
        <SiteLink href="/contact/" className="button hidden text-sm sm:inline-flex">Free 15-min call</SiteLink>
        <MobileMenu />
      </div>
    </div>
    <div className="wrap relative flex h-3 items-center justify-between border-t border-line lg:hidden">
      <Lark className="absolute -top-4 left-0 w-7" pose="perched" />
      <SiteLink href="/contact/" className="absolute -top-2 right-0 flex items-center gap-1 bg-paper pl-2 text-sm leading-none font-bold text-accent-ink sm:hidden">
        <Icon kind="phone" className="size-4" /> Free 15-min call
      </SiteLink>
    </div>
  </header>;
}
