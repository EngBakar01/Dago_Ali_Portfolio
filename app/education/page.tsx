
import type { Metadata } from "next";
import SiteContainer from "@/components/layout/SiteContainer";
import QualificationsSection from "@/components/education/QualificationsSection";
import TrainingSection from "@/components/education/TrainingSection";
import LanguagesSection from "@/components/education/LanguagesSection";
import CompetenciesSection from "@/components/education/CompetenciesSection";

export const metadata: Metadata = {
  title: "Education & Qualifications",
  description:
    "Explore Dago Ali's academic qualifications, professional training, language proficiency and competencies in applied linguistics and education.",
};

export default function EducationPage() {
  return (
    <main className="pt-[42px] pb-[70px]">
      <SiteContainer>
        <header className="pb-10">
          <h1 className="font-serif text-[2.05rem] leading-[1.15]">
            Education & Qualifications
          </h1>
        </header>

        <QualificationsSection />
        <TrainingSection />
        <LanguagesSection />
        <CompetenciesSection />
      </SiteContainer>
    </main>
  );
}
