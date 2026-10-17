
import { researchInterests } from "@/data/academic-work";

export default function ResearchInterests() {
  return (
    <section className="border-t border-rule py-10">
      <h2 className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]">
        Research Interests
      </h2>

      <ul className="flex flex-wrap gap-[10px]">
        {researchInterests.map((interest) => (
          <li
            key={interest}
            className="border border-ink px-[14px] py-1 text-[0.85rem]"
          >
            {interest}
          </li>
        ))}
      </ul>
    </section>
  );
}
