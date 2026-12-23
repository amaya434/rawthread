import { HeroSection } from '../components/home/HeroSection';
import { CategorySection } from '../components/home/CategorySection';
import { FeaturedCollection } from '../components/home/FeaturedCollection';
import { NewArrivalsSection } from '../components/home/NewArrivalsSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { BrandStorySection } from '../components/home/BrandStorySection';
import { NewsletterSection } from '../components/home/NewsletterSection';

export function HomePage({ selectedCategory, onSelectCategory }) {
  return (
    <main>
      <HeroSection />
      <CategorySection
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
      <FeaturedCollection
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
      <NewArrivalsSection />
      <HowItWorksSection />
      <BrandStorySection />
      <NewsletterSection />
    </main>
  );
}
