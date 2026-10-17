
import {
  presentationCategories,
  presentations,
} from "@/data/presentations";

export default function PresentationsContent() {
  const featured = presentations.find((item) => item.featured);

  return (
    <>
      <section className="pb-10">
        <h1 className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]">
          Conferences & Presentations
        </h1>
        <p className="max-w-[760px] text-[1.1rem]">
          Talks, workshops and seminars. The entries below
          are DEMO records until real information is supplied.
        </p>

        <ul className="mt-5 flex flex-wrap gap-[10px]">
          {presentationCategories.map((category) => (
            <li
              key={category}
              className="border border-ink px-[14px] py-1 text-[0.85rem]"
            >
              {category}
            </li>
          ))}
        </ul>
      </section>

      {featured && (
        <section className="border-t border-rule py-10">
          <h2 className="mb-[22px] font-serif text-[2.05rem]">
            Featured Presentation
          </h2>

          <article className="py-4">
            <h3 className="font-serif text-[1.3rem]">
              <span className="mr-2 border border-accent px-[7px] font-sans text-xs font-semibold text-accent-ink">
                DEMO
              </span>
              {featured.title}
            </h3>
            <p className="text-[0.9rem] text-muted">
              {featured.event} · {featured.year}
            </p>
            <p className="mt-[6px]">{featured.description}</p>
          </article>
        </section>
      )}

      <section className="border-t border-rule py-10">
        <h2 className="mb-[22px] font-serif text-[2.05rem]">
          Presentation List
        </h2>

        {presentations.filter((item) => !item.featured).map((item) => (
          <article
            key={item.title}
            className="grid gap-x-5 gap-y-2 py-[9px] min-[761px]:grid-cols-[150px_1fr]"
          >
            <span className="font-serif text-[1.45rem] text-accent-ink">
              {item.year}
            </span>

            <div>
              <h3 className="font-serif text-[1.3rem]">
                {item.demo && (
                  <span className="mr-2 border border-accent px-[7px] font-sans text-xs font-semibold text-accent-ink">
                    DEMO
                  </span>
                )}
                {item.title}
              </h3>
              <p>{item.type} · {item.event}</p>
              <p className="text-[0.92rem] text-muted">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
