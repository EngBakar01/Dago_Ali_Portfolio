
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const pages = [
  { title: "Home", path: "/" },
  { title: "Academic Positions", path: "/academic-positions" },
  { title: "Education", path: "/education" },
  { title: "Research", path: "/research" },
  { title: "Publications", path: "/publications" },
  { title: "Presentations", path: "/presentations" },
  { title: "Leadership & Service", path: "/leadership-service" },
  { title: "Contact", path: "/contact" },
];

type Entry = {
  title: string;
  path: string;
  heading: string;
  text: string;
};

export default function SearchResults({ query }: { query: string }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadPages() {
      try {
        const responses = await Promise.allSettled(
          pages.map(async (page) => {
            const response = await fetch(page.path);
            if (!response.ok) throw new Error("Page unavailable");

            const html = await response.text();
            const document = new DOMParser().parseFromString(
              html,
              "text/html"
            );

            const main = document.querySelector("main");
            if (!main) return [];

            let heading = page.title;

            return Array.from(
              main.querySelectorAll(
                "h1, h2, h3, p, li, td, dd"
              )
            ).flatMap((element) => {
              const text = element.textContent?.trim() || "";
              if (!text) return [];

              if (/^H[1-3]$/.test(element.tagName)) {
                heading = text;
              }

              return [{
                title: page.title,
                path: page.path,
                heading,
                text,
              }];
            });
          })
        );

        if (cancelled) return;

        setFailed(responses.some((r) => r.status === "rejected"));

        setEntries(
          responses.flatMap((result) =>
            result.status === "fulfilled" ? result.value : []
          )
        );
      } catch {
        if (!cancelled) setFailed(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadPages();

    return () => {
      cancelled = true;
    };
  }, []);

  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);

  const results = entries
    .filter((entry) => {
      const content =
        `${entry.title} ${entry.heading} ${entry.text}`.toLowerCase();

      return terms.every((term) => content.includes(term));
    })
    .filter((entry, index, array) =>
      array.findIndex(
        (item) =>
          item.path === entry.path &&
          item.text === entry.text
      ) === index
    )
    .slice(0, 30);

  if (loading) {
    return (
      <p role="status" className="text-muted">
        Searching website content...
      </p>
    );
  }

  return (
    <section aria-label="Search results" className="space-y-6">
      <p role="status" className="text-sm text-muted">
        {results.length} results found for &ldquo;{query}&rdquo;
        {results.length === 30 ? " (first 30)" : ""}
      </p>

      {failed && (
        <p role="alert" className="text-sm text-danger">
          Some pages could not be searched. Results may be incomplete.
        </p>
      )}

      {results.length === 0 && (
        <p>
          No matching content found. Try a different keyword.
        </p>
      )}

      <ul className="space-y-5">
        {results.map((result, index) => (
          <li
            key={`${result.path}-${index}`}
            className="border-b border-soft pb-5"
          >
            <p className="text-xs uppercase tracking-wide text-muted">
              {result.title}
            </p>

            <h2 className="mt-1 font-serif text-[1.35rem]">
              <Link
                href={result.path}
                className="text-accent-ink hover:underline"
              >
                {result.heading}
              </Link>
            </h2>

            <p className="mt-2 line-clamp-3 text-sm text-muted">
              {result.text}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
