import HeroSection from '../components/HeroSection.jsx';
import MarqueeSection from '../components/MarqueeSection.jsx';
import AboutSection from '../components/AboutSection.jsx';
import ScheduleSection from '../components/ScheduleSection.jsx';
import PrizesSection from '../components/PrizesSection.jsx';
import SponsorsSection from '../components/SponsorsSection.jsx';
import GallerySection from '../components/GallerySection.jsx';
import StageSection from '../components/StageSection.jsx';
import TeamSection from '../components/TeamSection.jsx';
import ExpectSection from '../components/ExpectSection.jsx';
import TestimonialSection from '../components/TestimonialSection.jsx';
import FaqSection from '../components/FaqSection.jsx';
import RegistrationSection from '../components/RegistrationSection.jsx';
import CtaSection from '../components/CtaSection.jsx';

export default function Home() {
  return (
    <div className="landing-page">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <StageSection />
      <ExpectSection />
      <ScheduleSection />
      <PrizesSection />
      <GallerySection />
      <TeamSection />
      <TestimonialSection />
      <SponsorsSection />
      <FaqSection />
      <RegistrationSection />
      <CtaSection />
    </div>
  );
}
