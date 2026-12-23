/**
 * Editorial greeting card mockup composition for the Hero section.
 * Intentionally contains NO fake product listings, prices, or sample catalogue titles —
 * purely tactile archival stationery mockups illustrating the RAWTHREAD aesthetic.
 */
export function HeroMockupComposition() {
  return (
    <div
      className="relative mx-auto w-full max-w-[520px] select-none lg:max-w-none"
      aria-label="Editorial composition of RAWTHREAD cotton-paper greeting card mockups"
    >
      {/* Architectural travertine plinth backdrop */}
      <div className="paper-grain relative aspect-[4/4.6] w-full overflow-hidden rounded-[2rem] border border-hairline/80 bg-[#F1EBE1] shadow-paper-lg">
        {/* Diagonal morning window sunlight cast */}
        <div className="sunlight-wash pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[#FAF7F2]/65 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#E8D4CC]/40 blur-3xl"
        />

        {/* Subtle botanical leaf shadow overlay (top-left corner) */}
        <svg
          viewBox="0 0 260 220"
          className="pointer-events-none absolute top-0 left-0 h-56 w-64 opacity-[0.09]"
          aria-hidden="true"
        >
          <path d="M-10 -6C44 26 98 78 148 158" fill="none" stroke="#1C1A18" strokeWidth="1.5" />
          <ellipse cx="42" cy="48" rx="28" ry="11" transform="rotate(28 42 48)" fill="#1C1A18" />
          <ellipse cx="78" cy="24" rx="26" ry="10" transform="rotate(-18 78 24)" fill="#1C1A18" />
          <ellipse cx="72" cy="96" rx="28" ry="11" transform="rotate(34 72 96)" fill="#1C1A18" />
          <ellipse cx="114" cy="70" rx="25" ry="9.5" transform="rotate(-10 114 70)" fill="#1C1A18" />
          <ellipse cx="116" cy="138" rx="22" ry="8.5" transform="rotate(22 116 138)" fill="#1C1A18" />
        </svg>

        {/* Back layer: Soft sage-tinted archival card peeking out */}
        <div
          style={{ '--float-rotate': '7deg' }}
          className="animate-float-slower paper-grain absolute z-10 top-[10%] right-[7%] h-[56%] w-[50%] rounded-xl border border-[#C6CEC2] bg-[#DCE2D8] p-5 shadow-envelope transition-transform duration-700 ease-out hover:rotate-[5deg]"
        >
          <div className="flex h-full flex-col justify-between rounded-lg border border-ink/10 p-4">
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
              <span className="text-[9px] uppercase tracking-[0.26em] text-ink/45">Atelier</span>
            </div>
            <svg viewBox="0 0 120 120" className="mx-auto h-24 w-24 opacity-40" aria-hidden="true">
              <circle cx="60" cy="60" r="36" fill="none" stroke="#2F362E" strokeWidth="0.7" />
              <path d="M60 88C60 66 56 44 62 28" fill="none" stroke="#2F362E" strokeWidth="0.8" />
              <ellipse cx="48" cy="54" rx="11" ry="4.5" transform="rotate(-28 48 54)" fill="none" stroke="#2F362E" strokeWidth="0.7" />
              <ellipse cx="72" cy="48" rx="11" ry="4.5" transform="rotate(24 72 48)" fill="none" stroke="#2F362E" strokeWidth="0.7" />
            </svg>
            <div className="mx-auto h-px w-10 bg-ink/20" />
          </div>
        </div>

        {/* Middle layer: Blush cotton envelope */}
        <div
          style={{ '--float-rotate': '4deg' }}
          className="animate-float-slow paper-grain absolute z-20 bottom-[10%] right-[7%] h-[40%] w-[60%] overflow-hidden rounded-xl border border-[#DEC9C0] bg-[#EBDAD3] shadow-envelope"
        >
          {/* Triangular envelope flap */}
          <svg viewBox="0 0 320 210" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0L160 112L320 0" fill="#E3CFC6" opacity="0.65" />
            <path d="M0 0L160 112L320 0" fill="none" stroke="#8C7368" strokeWidth="0.75" opacity="0.45" />
            <path d="M0 210L128 92" fill="none" stroke="#8C7368" strokeWidth="0.55" opacity="0.22" />
            <path d="M320 210L192 92" fill="none" stroke="#8C7368" strokeWidth="0.55" opacity="0.22" />
          </svg>
          {/* Smooth embossed wax seal */}
          <div className="wax-seal-shadow absolute top-[45%] left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#B98D7B] ring-4 ring-[#C79C8A]/35">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FAF7F2]/40">
              <span className="font-display text-sm italic text-[#FAF7F2]">R</span>
            </div>
          </div>
        </div>

        {/* Primary focal card: Elevated ivory cotton greeting card */}
        <div
          style={{ '--float-rotate': '-3deg' }}
          className="animate-float-slow paper-grain absolute z-30 top-[14%] left-[9%] flex h-[59%] w-[57%] flex-col justify-between rounded-xl border border-hairline bg-[#FDFBF8] p-6 shadow-paper-lg transition-transform duration-700 ease-out hover:-translate-y-1 hover:rotate-0 sm:p-7"
        >
          {/* Top micro hairline & archival mark */}
          <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.24em] text-stone">
            <span>Rawthread</span>
            <span>No. 01</span>
          </div>

          {/* Center architectural arch frame with minimal serif specimen */}
          <div className="my-4 flex flex-1 flex-col items-center justify-center rounded-t-full border border-hairline/90 bg-[#FAF7F2]/75 px-4 py-6 text-center">
            <svg viewBox="0 0 64 24" className="mb-3 h-4 w-12 text-terracotta" aria-hidden="true">
              <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="0.7" />
              <path d="M32 4L38 12L32 20L26 12Z" fill="none" stroke="currentColor" strokeWidth="0.75" />
              <line x1="42" y1="12" x2="62" y2="12" stroke="currentColor" strokeWidth="0.7" />
            </svg>
            <p className="font-display text-[1.45rem] leading-[1.12] tracking-[-0.01em] text-ink sm:text-[1.75rem]">
              For the ones
              <br />
              <em className="font-normal text-charcoal">we cherish</em>
            </p>
            <div className="mt-4 h-px w-8 bg-hairline-strong" />
          </div>

          {/* Bottom understated tagline */}
          <div className="flex items-center justify-between text-[8.5px] uppercase tracking-[0.22em] text-muted">
            <span>Digital Greeting</span>
            <span>Cotton Series</span>
          </div>
        </div>

        {/* Fine silk ribbon/thread diagonal accent */}
        <svg
          viewBox="0 0 520 600"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M360 -10C340 160 410 310 355 470C336 526 300 568 250 610"
            fill="none"
            stroke="#C7A491"
            strokeWidth="0.9"
            opacity="0.5"
          />
        </svg>

        {/* Bottom-left subtle studio stamp pill */}
        <div className="absolute z-40 bottom-5 left-5 rounded-full border border-hairline bg-[#FAF7F2]/92 px-3.5 py-1.5 backdrop-blur-sm">
          <span className="text-[10px] tracking-[0.2em] uppercase text-charcoal">
            Curated Studio Edition
          </span>
        </div>
      </div>
    </div>
  );
}
