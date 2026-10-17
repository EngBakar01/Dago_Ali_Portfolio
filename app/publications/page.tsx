
import type { Metadata } from "next";
import SiteContainer from "@/components/layout/SiteContainer";
import PublicationsList from "@/components/publications/PublicationsList";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Academic publications and scholarly writing related to Dago Ali's fields of applied linguistics and language education.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function PublicationsPage() {
  return (
    <main className="pt-[42px] pb-[70px]">
      <SiteContainer>
        <section className="pb-10">
          <h1 className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]">
            Publications
          </h1>

          <p className="max-w-[760px] text-[1.1rem]">
            Journal articles, books, chapters and conference papers.
            The entries below are DEMO records only and are not
            verified publications by Dago Ali.
          </p>
        </section>

        <PublicationsList />
      </SiteContainer>
    </main>
  );
}
