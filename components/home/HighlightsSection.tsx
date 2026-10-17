
const highlights = [
  {
    value: "10+ years",
    description: "Professional experience in higher education",
  },
  {
    value: "50+",
    description: "Undergraduate research projects supervised",
  },
  {
    value: "Since 2023",
    description: "Director, University Language Centre",
  },
];

export default function HighlightsSection() {
  return (
    <section
      aria-labelledby="highlights-title"
      className="border-t border-rule py-10"
    >
      <h2
        id="highlights-title"
        className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]"
      >
        Academic Highlights
      </h2>

      <div className="space-y-0">
        {highlights.map((item) => (
          <div
            key={item.value}
            className="grid gap-x-5 gap-y-1 py-[9px] min-[761px]:grid-cols-[150px_1fr]"
          >
            <span className="font-serif text-[1.45rem] leading-[1.3] text-accent-ink">
              {item.value}
            </span>

            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
