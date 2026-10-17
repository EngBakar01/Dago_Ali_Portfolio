
import type { Metadata } from "next";
import SiteContainer from "@/components/layout/SiteContainer";
import ResearchOverview from "@/components/research/ResearchOverview";
import ResearchInterests from "@/components/research/ResearchInterests";
import ResearchSupervision from "@/components/research/ResearchSupervision";
import ResearchMethodology from "@/components/research/ResearchMethodology";
import ResearchProjects from "@/components/research/ResearchProjects";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research interests, supervision and expertise of Dago Ali in applied linguistics and language education.",
};

export default function ResearchPage() {
  return (
    <main className="pt-[42px] pb-[70px]">
      <SiteContainer>
        <ResearchOverview />
        <ResearchInterests />
        <ResearchSupervision />
        <ResearchMethodology />
        <ResearchProjects />
      </SiteContainer>
    </main>
  );
}
