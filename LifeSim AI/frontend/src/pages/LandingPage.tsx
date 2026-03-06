import { Hero } from '../components/Hero';
import { HowItWorks } from '../components/HowItWorks';
import { FeaturesOverview } from '../components/FeaturesOverview';

export function LandingPage() {
  return (
    <div>
      <Hero />
      <HowItWorks />
      <FeaturesOverview />
    </div>
  );
}
