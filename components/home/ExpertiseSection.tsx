
const expertise = [
  "Applied Linguistics",
  "EFL Pedagogy & English Language Teaching",
  "Language Assessment & Testing",
  "Curriculum Development",
  "Academic Writing & Research Supervision",
  "Teacher Training & Mentoring",
];

export default function ExpertiseSection() {
  return (
    <section
      aria-labelledby="expertise-title"
      className="border-t border-rule py-10"
    >
      <h2
        id="expertise-title"
        className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]"
      >
        Areas of Expertise
      </h2>

      <ul className="flex flex-wrap gap-[10px]">
        {expertise.map((item) => (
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
