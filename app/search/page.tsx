
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import SiteContainer from "@/components/layout/SiteContainer";
import SearchResults from "@/components/search/SearchResults";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the Dago Ali academic portfolio.",
  robots: { index: false, follow: true },
};


type SearchProps = {
  searchParams: Promise<{
    q?: string | string[];
    from?: string | string[];
  }>;
};


async function SearchContent({ searchParams }: SearchProps) {
  const params = await searchParams;
  
const allowedPages = [
  "/",
  "/academic-positions",
  "/education",
  "/research",
  "/publications",
  "/presentations",
  "/leadership-service",
  "/contact",
];

const returnPage =
  typeof params.from === "string" &&
  allowedPages.includes(params.from)
    ? params.from
    : "/";


  const query =
    typeof params.q === "string"
      ? params.q.trim().slice(0, 80)
      : "";

  if (query.length < 2) {
    return (
      <p className="mt-6 text-muted">
        Click the search icon in the navigation to search the website.
      </p>
    );
  }

  return (
    <div className="mt-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-sm text-muted">
          Results for &ldquo;{query}&rdquo;
        </p>

        
        <Link
        href={returnPage}
        className="text-sm font-semibold text-accent-ink hover:underline"
        >
        Clear search ×
        </Link>

      </div>

      <SearchResults key={query} query={query} />
    </div>
  );
}

export default function SearchPage({ searchParams }: SearchProps) {
  return (
    <main className="py-12">
      <SiteContainer>
        <h1 className="font-serif text-[2.2rem]">
          Search the Portfolio
        </h1>

        <Suspense
          fallback={
            <p role="status" className="mt-6 text-muted">
              Loading search...
            </p>
          }
        >
          <SearchContent searchParams={searchParams} />
        </Suspense>
      </SiteContainer>
    </main>
  );
}
