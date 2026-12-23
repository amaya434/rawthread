import { Instagram, Mail, ArrowUpRight } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { FOOTER_LINKS } from '../../data/navigation';

export function Footer({ onOpenInfo }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-cream/65">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 sm:pt-20 lg:px-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand summary */}
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-5 font-display text-xl italic text-charcoal">
              Every Moment Deserves a Memory.
            </p>
            <p className="mt-3 max-w-sm text-sm font-light leading-[1.75] text-stone">
              An independent digital greeting and creative template marketplace devoted to quiet elegance, personal storytelling, and lasting impressions.
            </p>
          </div>

          {/* Navigation group */}
          <div className="lg:col-span-2 lg:col-start-7">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-stone">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.brand.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm font-light text-charcoal transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect group */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-stone">
              Connect
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="mailto:hello@rawthread.studio"
                  className="inline-flex items-center gap-2 text-sm font-light text-charcoal transition-colors hover:text-ink"
                >
                  <Mail className="h-3.5 w-3.5 text-stone" strokeWidth={1.5} />
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-light text-charcoal transition-colors hover:text-ink"
                >
                  <Instagram className="h-3.5 w-3.5 text-stone" strokeWidth={1.5} />
                  Instagram
                  <ArrowUpRight className="h-3 w-3 text-muted" strokeWidth={1.5} />
                </a>
              </li>
            </ul>
          </div>

          {/* Legal group */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-stone">
              Legal
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.legal.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onOpenInfo(item.action)}
                    className="text-left text-sm font-light text-charcoal transition-colors hover:text-ink"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-7 text-xs font-light text-stone sm:flex-row sm:items-center">
          <p>© {year} RAWTHREAD. All rights reserved.</p>
          <p className="tracking-[0.06em]">Thoughtfully designed digital creations.</p>
        </div>
      </div>
    </footer>
  );
}
