
import {
  leadershipRoles,
  curriculumContributions,
  mentoring,
  initiatives,
} from "@/data/leadership";

const sections = [
  {
    title: "Curriculum Development Contributions",
    items: curriculumContributions,
  },
  {
    title: "Teacher Training & Mentoring",
    items: mentoring,
  },
  {
    title: "Institutional Initiatives",
    items: initiatives,
  },
];

export default function LeadershipContent() {
  return (
    <>
      <section className="pb-10">
        <h1 className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]">
          Leadership & Service
        </h1>
        <p className="max-w-[760px] text-[1.1rem]">
          Academic administration, departmental management,
          instructor development and institutional program improvement.
        </p>
      </section>

      <section className="border-t border-rule py-10">
        <h2 className="mb-[22px] font-serif text-[2.05rem]">
          Leadership Roles
        </h2>

        {leadershipRoles.map((role) => (
          <article
            key={role.title}
            className="grid gap-x-5 gap-y-2 py-[9px] min-[761px]:grid-cols-[150px_1fr]"
          >
            <span className="font-serif text-[1.45rem] text-accent-ink">
              {role.period}
            </span>
            <div>
              <h3 className="font-serif text-[1.3rem]">
                {role.title}
              </h3>
              <p>{role.institution}</p>
            </div>
          </article>
        ))}
      </section>

      {sections.map((section) => (
        <section
          key={section.title}
          className="border-t border-rule py-10"
        >
          <h2 className="mb-[22px] font-serif text-[2.05rem]">
            {section.title}
          </h2>

          <ul className="list-disc space-y-1 pl-[22px]">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
