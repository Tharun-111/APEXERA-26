import BackgroundEffects from "@/components/BackgroundEffects";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EventsSection from "@/components/EventsSection";
import ScheduleSection from "@/components/ScheduleSection";
import PartnersSection from "@/components/PartnersSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="relative">
      <BackgroundEffects />
      <Navbar />
      <div className="fixed bottom-3 right-3 z-50 rounded-lg bg-card px-3 py-2 text-sm border border-border shadow-lg">Portfolio archive · March 2026 · Registration closed</div>
      <HeroSection />
      <AboutSection />
      <EventsSection />
      <ScheduleSection />
      <PartnersSection />
      <ContactSection />
    </div>
  );
};

export default Index;
