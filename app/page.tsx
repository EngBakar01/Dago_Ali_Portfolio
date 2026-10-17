
import ProfileHero from "@/components/home/ProfileHero";
import SiteContainer from "@/components/layout/SiteContainer";
import AboutSection from "@/components/home/AboutSection";
import ExpertiseSection from "@/components/home/ExpertiseSection";
import HighlightsSection from "@/components/home/HighlightsSection";
import AppointmentSection from "@/components/home/AppointmentSection";
import FeaturedWorkSection from "@/components/home/FeaturedWorkSection";
import CollaborationSection from "@/components/home/CollaborationSection";

export default function HomePage() {
  return (
    <main className="py-12 pb-12"> 
      <SiteContainer>
        <ProfileHero />
        <AboutSection />
        <ExpertiseSection />
        <HighlightsSection />
        <AppointmentSection />
        <FeaturedWorkSection />
        <CollaborationSection />
      </SiteContainer>
    </main>
  );
}
