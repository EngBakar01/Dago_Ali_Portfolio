
const positions = [
  {
    period: "10+ years",
    title: "Lecturer, Linguistics & English Language Studies",
    institution: "Islamic University in Uganda, Mbale",
    note: "Exact dates to confirm",
    responsibilities: [
      "Taught Linguistics, Communication Skills and English Language Studies",
      "Developed teaching modules and instructional resources",
      "Initiated an English Language Placement Test",
      "Participated in the design and implementation of MA Applied Linguistics and MA Kiswahili programs",
      "Contributed to curricula for Luganda, Lusoga, Ateso, Lumasaba, Chinese and French",
    ],
  },
  {
    period: "Dates to confirm",
    title: "Head of Department, English Language & Literature",
    institution:
      "Islamic University in Uganda · Hamdan Girls High School · Makhai Seed Secondary School",
    note: "",
    responsibilities: [
      "Managed academic departments and teaching teams",
      "Supervised curriculum delivery and student assessment",
      "Coordinated teaching schedules, academic reporting and staff development",
    ],
  },
];

export default function PreviousPositions() {
  return (
    <section className="border-t border-rule py-10">
      <h2 className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]">
        Previous Academic Positions
      </h2>

      {positions.map((position) => (
        <article
          key={position.title}
          className="grid gap-x-5 gap-y-2 py-[9px] min-[761px]:grid-cols-[150px_1fr]"
        >
          <span className="font-serif text-[1.45rem] leading-[1.3] text-accent-ink">
            {position.period}
          </span>

          <div>
            <h3 className="font-serif text-[1.3rem] leading-[1.3]">
              {position.title}
            </h3>

            <p>{position.institution}</p>

            {position.note && (
              <p className="text-[0.92rem] text-muted">
                {position.note}
              </p>
            )}

            <ul className="mt-2 list-disc space-y-1 pl-[22px]">
              {position.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
