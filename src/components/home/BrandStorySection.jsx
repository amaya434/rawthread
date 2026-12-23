import { ArrowRight } from 'lucide-react';
import { BrandStoryVisual } from '../../assets/BrandStoryVisual';
import { Button } from '../ui/Button';

export function BrandStorySection() {
  return (
    <section
      id="about"
      className="border-t border-hairline/70 bg-ivory py-22 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left editorial moodboard */}
        <div className="lg:col-span-6">
          <BrandStoryVisual />
        </div>

        {/* Right brand narrative */}
        <div className="flex flex-col items-start lg:col-span-6 lg:pl-4">
          <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-stone">
            Our Story
          </span>

          <h2 className="mt-4 font-display text-[2.45rem] leading-[1.1] tracking-[-0.01em] text-ink sm:text-[3.1rem] lg:text-[3.4rem]">
            Little Designs.
            <br />
            <em className="font-normal text-charcoal">Meaningful Memories.</em>
          </h2>

          <div className="mt-7 space-y-5 text-[15.5px] font-light leading-[1.82] text-charcoal">
            <p>
              RAWTHREAD was born from a simple conviction: the moments we pause to honour deserve more than a hurried message. Through thoughtfully designed digital greetings and creative templates, we help you turn birthdays, anniversaries, vows, and quiet gestures into keepsakes that linger.
            </p>
            <p>
              Every edition published here is crafted in-house with restraint, warmth, and an eye for timeless typography—bringing the tactility of fine stationery into the ease of the digital world.
            </p>
          </div>

          {/* Minimalist values row */}
          <div className="mt-10 grid w-full grid-cols-3 gap-6 border-t border-hairline pt-8">
            <div>
              <p className="font-display text-2xl text-ink sm:text-[1.7rem]">Curated</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-stone">
                In-House Studio
              </p>
            </div>
            <div>
              <p className="font-display text-2xl text-ink sm:text-[1.7rem]">Personal</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-stone">
                Made to Customise
              </p>
            </div>
            <div>
              <p className="font-display text-2xl text-ink sm:text-[1.7rem]">Timeless</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-stone">
                Digital Keepsakes
              </p>
            </div>
          </div>

          <Button variant="secondary" href="#categories" className="mt-10">
            Explore Occasions
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </Button>
        </div>
      </div>
    </section>
  );
}
