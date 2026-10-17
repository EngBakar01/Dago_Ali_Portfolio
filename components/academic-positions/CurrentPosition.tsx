
const responsibilities = [
  "Strategic and academic leadership",
  "General English, Academic English (EAP) and IELTS/international test-preparation programs",
  "Curriculum development, instructional standards and quality assurance",
  "Recruitment, training and mentoring of instructors",
  "Institutional partnerships and international accreditation initiatives",
  "Language placement and testing-system development",
  "ULC marketing and outreach",
];

export default function CurrentPosition() {
  return (
    <section className="border-t border-rule py-10">
      <h2 className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]">
        Current Position
      </h2>

      <div className="grid gap-x-5 gap-y-2 py-[9px] min-[761px]:grid-cols-[150px_1fr]">
        <span className="font-serif text-[1.45rem] leading-[1.3] text-accent-ink">
          2023–present
        </span>

        <div>
          <h3 className="font-serif text-[1.3rem] leading-[1.3]">
            Director, University Language Centre (ULC)
          </h3>

          <p>
            Jamhuriya University of Science and Technology
            {" · "}Mogadishu, Somalia
          </p>

          <ul className="mt-2 list-disc space-y-1 pl-[22px]">
            {responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
