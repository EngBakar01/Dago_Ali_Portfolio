
import { researchMethods } from "@/data/academic-work";

export default function ResearchMethodology() {
  return (
    <section className="border-t border-rule py-10">
      <h2 className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]">
        Research Methodology Expertise
      </h2>

      <ul className="list-disc space-y-1 pl-[22px]">
        {researchMethods.map((method) => (
          <li key={method}>{method}</li>
        ))}
      </ul>
    </section>
  );
}
