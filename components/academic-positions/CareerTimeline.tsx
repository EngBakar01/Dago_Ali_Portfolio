
const timeline = [
  {
    period: "2023–present",
    description:
      "Director, University Language Centre · Jamhuriya University of Science and Technology, Mogadishu",
  },
  {
    period: "Dates to confirm",
    description:
      "Head of Department · Islamic University in Uganda, Hamdan Girls High School, Makhai Seed Secondary School",
  },
  {
    period: "Dates to confirm",
    description:
      "Lecturer, Linguistics & English Language Studies · Islamic University in Uganda, Mbale",
  },
];

export default function CareerTimeline() {
  return (
    <section className="border-t border-rule py-10">
      <h2 className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]">
        Career Timeline
      </h2>

      <div>
        {timeline.map((item) => (
          <div
            key={item.description}
            className="grid gap-x-5 gap-y-1 py-[9px] min-[761px]:grid-cols-[150px_1fr]"
          >
            <span className="font-serif text-[1.45rem] leading-[1.3] text-accent-ink">
              {item.period}
            </span>

            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
