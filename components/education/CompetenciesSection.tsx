
const competencies = [
  "Academic leadership & institutional management",
  "Curriculum design & review",
  "English language teaching (EFL/EAP)",
  "Language assessment & testing",
  "Teacher training & mentoring",
  "Research supervision",
  "Academic writing & publishing",
  "Program development & quality assurance",
];

export default function CompetenciesSection() {
  return (
    <section
      aria-labelledby="competencies-title"
      className="border-t border-rule py-10"
    >
      <h2
        id="competencies-title"
        className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]"
      >
        Key Competencies
      </h2>

      <ul className="flex flex-wrap gap-[10px]">
        {competencies.map((item) => (
          <li
            key={item}
            className="border border-ink px-[14px] py-1 text-[0.85rem]"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
