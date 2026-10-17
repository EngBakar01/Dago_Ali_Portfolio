
import type { Metadata } from "next";
import SiteContainer from "@/components/layout/SiteContainer";
import LeadershipContent from "@/components/leadership/LeadershipContent";

export const metadata: Metadata = {
  title: "Leadership & Service",
  description:
    "Explore Dago Ali's university leadership, curriculum development, teacher mentoring and institutional service.",
};

export default function LeadershipPage() {
  return (
    <main className="pt-[42px] pb-[70px]">
      <SiteContainer>
        <LeadershipContent />
      </SiteContainer>
    </main>
  );
}
