
import type { Metadata } from "next";
import SiteContainer from "@/components/layout/SiteContainer";
import PresentationsContent from "@/components/presentations/PresentationsContent";

export const metadata: Metadata = {
  title: "Presentations",
  description:
    "Conferences, academic presentations, seminars and workshops related to Dago Ali's academic portfolio.",
  robots: { index: false, follow: true },
};

export default function PresentationsPage() {
  return (
    <main className="pt-[42px] pb-[70px]">
      <SiteContainer>
        <PresentationsContent />
      </SiteContainer>
    </main>
  );
}
