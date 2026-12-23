import { HOW_IT_WORKS_STEPS } from '../../data/steps';
import { SectionHeading } from '../ui/SectionHeading';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-hairline/70 bg-cream/55 py-22 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Simple Process"
          title="How It Works"
          description="From finding the right sentiment to sending a lasting digital memory—effortlessly composed in four calm steps."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-0">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <div
              key={step.number}
              className={`group relative flex flex-col justify-between rounded-2xl border border-hairline bg-alabaster/80 p-7 transition-all duration-300 hover:bg-alabaster hover:shadow-paper lg:rounded-none lg:border-y-0 lg:border-l-0 lg:bg-transparent lg:px-8 lg:py-4 lg:hover:bg-transparent lg:hover:shadow-none ${
                index < HOW_IT_WORKS_STEPS.length - 1
                  ? 'lg:border-r lg:border-hairline-strong/80'
                  : 'lg:border-r-0'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-[2.35rem] leading-none text-terracotta/85 transition-transform duration-300 group-hover:translate-x-0.5">
                    {step.number}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-muted">
                    Step {index + 1}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-[1.65rem] leading-[1.2] text-ink">
                  {step.title}
                </h3>

                <p className="mt-3 text-[14.5px] font-light leading-[1.75] text-charcoal">
                  {step.description}
                </p>
              </div>

              <div className="mt-8 h-px w-8 bg-hairline-strong transition-all duration-500 group-hover:w-14 group-hover:bg-ink/50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
