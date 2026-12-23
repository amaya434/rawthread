import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '../ui/Button';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      className="border-t border-hairline/70 bg-ivory py-22 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="paper-grain relative overflow-hidden rounded-[2rem] border border-hairline bg-[#F3EDE3] px-6 py-16 text-center shadow-paper sm:px-12 sm:py-20">
          {/* Soft ambient pastel circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-20 h-60 w-60 rounded-full bg-blush/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-20 h-60 w-60 rounded-full bg-sage/35 blur-3xl"
          />

          <div className="relative mx-auto max-w-xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-stone">
              Newsletter
            </span>

            <h2 className="mt-3 font-display text-[2.5rem] leading-[1.1] text-ink sm:text-[3.1rem]">
              Stay Inspired.
            </h2>

            <p className="mt-4 text-[15px] font-light leading-[1.75] text-charcoal">
              Receive quiet notes whenever a new digital greeting collection, seasonal edition, or customisation release arrives at RAWTHREAD.
            </p>

            {subscribed ? (
              <div className="mx-auto mt-9 inline-flex max-w-md flex-col items-center gap-2 rounded-2xl border border-hairline-strong bg-ivory/90 px-7 py-5 shadow-xs">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sage/60 text-ink">
                  <Check className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <p className="font-display text-2xl text-ink">Thank you for joining.</p>
                <p className="text-xs font-light leading-[1.6] text-stone">
                  Subscription captured for this preview. Email delivery will connect when the studio launches.
                </p>
                <button
                  type="button"
                  onClick={() => setSubscribed(false)}
                  className="mt-1 text-[11px] uppercase tracking-[0.18em] text-charcoal underline underline-offset-4 hover:text-ink"
                >
                  Use another email
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mx-auto mt-9 max-w-md"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-hairline-strong sm:bg-ivory sm:p-1.5 sm:shadow-xs sm:focus-within:border-ink/60">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your email address"
                    className="w-full rounded-full border border-hairline-strong bg-ivory px-5 py-3 text-sm font-light text-ink placeholder:text-muted focus:border-ink focus:outline-none sm:border-0 sm:bg-transparent sm:py-2.5"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'newsletter-error' : undefined}
                  />
                  <Button type="submit" variant="primary" size="md" className="shrink-0">
                    Subscribe
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </Button>
                </div>
                {error && (
                  <p
                    id="newsletter-error"
                    className="mt-3 text-xs text-[#8A4A3E]"
                    role="alert"
                  >
                    {error}
                  </p>
                )}
                <p className="mt-4 text-[11px] font-light tracking-[0.04em] text-stone">
                  Thoughtful updates only. Never cluttered, unsubscribe anytime.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
