
"use client";

import { useState } from "react";
import { publications } from "@/data/academic-work";

export default function PublicationsList() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [year, setYear] = useState("");

  const types = [...new Set(publications.map((p) => p.type))];
  const years = [...new Set(publications.map((p) => p.year))]
    .sort((a, b) => b - a);

  const results = publications.filter(
    (p) =>
      p.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!type || p.type === type) &&
      (!year || String(p.year) === year)
  );

  return (
    <section className="border-t border-rule py-10">
      <div className="mb-5 grid gap-3 min-[761px]:grid-cols-[1fr_200px_140px]">
        <div>
          <label htmlFor="pub-search" className="mb-[6px] block text-sm font-semibold">
            Search by title
          </label>
          <input
            id="pub-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Type a title"
            maxLength={150}
            className="w-full rounded-none border border-ink bg-white px-[13px] py-[11px] text-[0.95rem]"
          />
        </div>

        <div>
          <label htmlFor="pub-type" className="mb-[6px] block text-sm font-semibold">
            Type
          </label>
          <select
            id="pub-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-none border border-ink bg-white px-[13px] py-[11px] text-[0.95rem]"
          >
            <option value="">All types</option>
            {types.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pub-year" className="mb-[6px] block text-sm font-semibold">
            Year
          </label>
          <select
            id="pub-year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-full rounded-none border border-ink bg-white px-[13px] py-[11px] text-[0.95rem]"
          >
            <option value="">All years</option>
            {years.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mb-3 text-sm text-muted" role="status" aria-live="polite">
        {results.length} publication{results.length !== 1 ? "s" : ""} found
      </p>

      <div>
        {results.length === 0 ? (
          <p className="text-muted">
            No publications match your search. Try another filter.
          </p>
        ) : (
          results.map((publication) => (
            <article
              key={publication.title}
              className="border-b border-soft py-4 last:border-0"
            >
              <h2 className="font-serif text-[1.3rem] leading-[1.3]">
                {publication.demo && (
                  <span className="mr-2 inline-block border border-accent px-[7px] font-sans text-[0.72rem] font-semibold text-accent-ink">
                    DEMO
                  </span>
                )}
                {publication.title}
              </h2>

              <p className="mt-1 text-[0.9rem] text-muted">
                {publication.type} · {publication.year}
              </p>

              <p className="mt-[6px]">{publication.abstract}</p>

              <p className="mt-1 text-[0.9rem] text-muted">
                {publication.tags.join(", ")}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
