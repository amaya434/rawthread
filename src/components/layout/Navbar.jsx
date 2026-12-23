import { useEffect, useState } from 'react';
import { Search, User, ShoppingBag, Menu } from 'lucide-react';
import { NAV_LINKS } from '../../data/navigation';
import { Logo } from '../ui/Logo';

export function Navbar({
  onOpenSearch,
  onOpenAccount,
  onOpenBag,
  onOpenMobileMenu,
  bagCount = 0,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = [
        { id: 'home', href: '#home' },
        { id: 'categories', href: '#categories' },
        { id: 'explore', href: '#explore' },
        { id: 'about', href: '#about' },
      ];
      const scrollPos = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(sections[i].href);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-hairline bg-ivory/92 backdrop-blur-md shadow-[0_1px_12px_rgba(28,26,24,0.03)]'
          : 'border-b border-transparent bg-ivory/80 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Brand logo + mobile menu button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-cream hover:text-ink lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.4} />
          </button>
          <Logo />
        </div>

        {/* Centre: Primary navigation */}
        <nav
          className="hidden items-center gap-9 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-active={activeHref === link.href}
              className={`nav-link-underline text-[13px] tracking-[0.06em] transition-colors duration-200 ${
                activeHref === link.href
                  ? 'font-medium text-ink'
                  : 'font-normal text-charcoal hover:text-ink'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Utility icons */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-cream hover:text-ink"
            aria-label="Search templates and occasions"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.4} />
          </button>
          <button
            type="button"
            onClick={onOpenAccount}
            className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-cream hover:text-ink"
            aria-label="Account"
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1.4} />
          </button>
          <button
            type="button"
            onClick={onOpenBag}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-cream hover:text-ink"
            aria-label={`Shopping bag (${bagCount} items)`}
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.4} />
            {bagCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[9px] font-medium text-ivory">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
