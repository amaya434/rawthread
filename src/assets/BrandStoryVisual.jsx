/**
 * Minimalist atelier moodboard composition for the Brand Story section.
 */
export function BrandStoryVisual() {
  const paletteSwatches = [
    { name: 'Ivory', hex: '#FAF7F2' },
    { name: 'Champagne', hex: '#E5DAC6' },
    { name: 'Blush', hex: '#E8D4CC' },
    { name: 'Sage', hex: '#CBD3C7' },
    { name: 'Dusty Blue', hex: '#CBD4DC' },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[490px] select-none lg:mx-0">
      <div className="paper-grain relative aspect-[4/4.4] w-full overflow-hidden rounded-[2rem] border border-hairline bg-[#F0E9DE] p-7 shadow-paper sm:p-9">
        <div className="sunlight-wash pointer-events-none absolute inset-0" />

        {/* Subtle arched inset frame */}
        <div className="relative flex h-full flex-col justify-between rounded-t-[9rem] rounded-b-2xl border border-hairline-strong/70 bg-[#FAF7F2]/85 p-7 shadow-sm sm:p-9">
          {/* Header mark */}
          <div className="flex items-center justify-between text-[9.5px] uppercase tracking-[0.25em] text-stone">
            <span>Studio Philosophy</span>
            <span>Est. Rawthread</span>
          </div>

          {/* Center delicate botanical pressing */}
          <div className="flex flex-col items-center text-center">
            <svg viewBox="0 0 180 150" className="mb-5 h-32 w-40 opacity-75" aria-hidden="true">
              <circle cx="90" cy="72" r="54" fill="#E5DAC6" opacity="0.28" />
              <path
                d="M90 126C88 92 92 58 106 24"
                fill="none"
                stroke="#4A453E"
                strokeWidth="0.9"
              />
              <path
                d="M90 100C72 92 60 76 64 64C76 70 86 84 90 100Z"
                fill="#CBD3C7"
                fillOpacity="0.65"
                stroke="#4A453E"
                strokeWidth="0.65"
              />
              <path
                d="M93 80C112 72 122 58 118 48C106 54 96 66 93 80Z"
                fill="#E8D4CC"
                fillOpacity="0.6"
                stroke="#4A453E"
                strokeWidth="0.65"
              />
              <path
                d="M96 58C80 50 74 36 78 28C88 34 94 46 96 58Z"
                fill="#FAF7F2"
                stroke="#4A453E"
                strokeWidth="0.65"
              />
              <circle cx="106" cy="24" r="2.8" fill="#C7A491" opacity="0.8" />
            </svg>

            <p className="font-display text-2xl leading-[1.2] text-ink italic sm:text-[1.75rem]">
              “Every Moment Deserves
              <br />
              a Memory.”
            </p>
          </div>

          {/* Tonal pastel palette bar */}
          <div className="space-y-3 border-t border-hairline pt-5">
            <div className="flex items-center justify-center gap-2.5">
              {paletteSwatches.map((swatch) => (
                <span
                  key={swatch.name}
                  title={swatch.name}
                  className="h-5 w-5 rounded-full border border-ink/10 shadow-xs transition-transform duration-300 hover:scale-110"
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
            </div>
            <p className="text-center text-[9.5px] uppercase tracking-[0.22em] text-muted">
              Warm Ivory · Soft Pastel · Tactile Simplicity
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
