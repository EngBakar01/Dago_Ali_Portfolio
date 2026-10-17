
import type { Metadata } from "next";
import SiteContainer from "@/components/layout/SiteContainer";
import PositionsIntro from "@/components/academic-positions/PositionsIntro";
import CurrentPosition from "@/components/academic-positions/CurrentPosition";
import PreviousPositions from "@/components/academic-positions/PreviousPositions";
import TeachingExperience from "@/components/academic-positions/TeachingExperience";
import CareerTimeline from "@/components/academic-positions/CareerTimeline";

export const metadata: Metadata = {
  title: "Academic Positions",
  description:
    "Explore Dago Ali's academic appointments, teaching experience and university leadership roles.",
};

export default function AcademicPositionsPage() {
  return (
    <main className="pt-[42px] pb-[70px]">
      <SiteContainer>
        <PositionsIntro />
        <CurrentPosition />
        <PreviousPositions />
        <TeachingExperience />
        <CareerTimeline />
      </SiteContainer>
    </main>
  );
}
