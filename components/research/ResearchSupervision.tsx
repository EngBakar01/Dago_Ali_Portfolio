
import { researchSupervision } from "@/data/academic-work";

export default function ResearchSupervision() {
  return (
    <section className="border-t border-rule py-10">
      <h2 className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]">
        Research Supervision
      </h2>

      <ul className="list-disc space-y-1 pl-[22px]">
        {researchSupervision.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
