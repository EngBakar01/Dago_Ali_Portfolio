
import Link from "next/link";

const featuredWork = [
  {
    title:
      "English Language Learning Challenges in Multilingual University Classrooms",
    meta: "Journal article (example) · 2025",
  },
  {
    title:
      "Exploring English Language Learning Challenges in Multilingual Classrooms",
    meta:
      "Research project (example) · Applied Linguistics / Qualitative Research",
  },
];

export default function FeaturedWorkSection() {
  return (
    <section
      aria-labelledby="featured-title"
      className="border-t border-rule py-10"
    >
      <h2
        id="featured-title"
        className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]"
      >
        Featured Academic Work
      </h2>

      <div>
        {featuredWork.map((work) => (
          <article
            key={work.title}
            className="border-b border-soft py-4 last:border-b-0"
          >
            <h3 className="font-serif text-[1.3rem] leading-[1.3]">
              <span className="mr-2 inline-block border border-accent px-[7px] py-0 align-middle font-sans text-[0.72rem] font-semibold tracking-wide text-accent-ink">
                DEMO
              </span>
              {work.title}
            </h3>

            <p className="mt-1 text-[0.9rem] text-muted">
              {work.meta}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-[18px] flex flex-wrap gap-x-[30px] gap-y-2 text-[0.95rem] font-semibold">
        <Link
          href="/publications"
          className="text-accent-ink hover:underline"
        >
          Publications →
        </Link>

        <Link
          href="/research"
          className="text-accent-ink hover:underline"
        >
          Research →
        </Link>
      </div>
    </section>
  );
}
