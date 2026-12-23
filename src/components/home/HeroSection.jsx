import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { HeroMockupComposition } from '../../assets/HeroMockupComposition';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ivory pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle warm radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[540px] w-[540px] translate-x-1/3 -translate-y-1/4 rounded-full bg-champagne/25 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left column: Editorial typography */}
        <div className="animate-fade-up flex flex-col items-start lg:col-span-6 lg:pr-6">
          <span className="inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.28em] text-stone">
            <span className="h-px w-7 bg-terracotta" aria-hidden="true" />
            Every Moment Deserves a Memory.
          </span>

          <h1 className="mt-6 font-display text-[3.1rem] leading-[1.04] tracking-[-0.02em] text-ink sm:text-[4.2rem] lg:text-[4.75rem]">
            Make Every
            <br />
            Moment <em className="font-normal text-charcoal">Beautiful.</em>
          </h1>

          <p className="mt-7 max-w-lg text-[16px] font-light leading-[1.78] text-charcoal sm:text-[17px]">
            Thoughtfully designed digital greetings and creative templates for life’s most meaningful moments.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button variant="primary" size="lg" href="#explore">
              Explore Collection
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Button>
            <Button variant="secondary" size="lg" href="#how-it-works">
              Create Your Own
            </Button>
          </div>

          {/* Subtle atelier assurance line */}
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-hairline pt-7 text-[11.5px] uppercase tracking-[0.2em] text-stone">
            <span>Ready-Made Editions</span>
            <span className="hidden h-1 w-1 rounded-full bg-hairline-strong sm:inline-block" aria-hidden="true" />
            <span>Customisable Designs</span>
            <span className="hidden h-1 w-1 rounded-full bg-hairline-strong sm:inline-block" aria-hidden="true" />
            <span>Instant Digital Sharing</span>
          </div>
        </div>

        {/* Right column: Bespoke greeting card mockup composition */}
        <div
          className="animate-fade-up lg:col-span-6"
          style={{ animationDelay: '140ms' }}
        >
          <HeroMockupComposition />
        </div>
      </div>
    </section>
  );
}
