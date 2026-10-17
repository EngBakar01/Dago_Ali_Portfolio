
import { researchProjects } from "@/data/academic-work";

export default function ResearchProjects() {
  return (
    <section className="border-t border-rule py-10">
      <h2 className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]">
        Selected Research Projects
      </h2>

      {researchProjects.map((project) => (
        <article
          key={project.title}
          className="border-b border-soft py-4 last:border-0"
        >
          <h3 className="font-serif text-[1.3rem] leading-[1.3]">
            {project.demo && (
              <span className="mr-2 inline-block border border-accent px-[7px] font-sans text-[0.72rem] font-semibold text-accent-ink">
                DEMO
              </span>
            )}
            {project.title}
          </h3>

          <p className="mt-1 text-[0.9rem] text-muted">
            {project.category}
          </p>

          <p className="mt-[6px]">{project.description}</p>
        </article>
      ))}
    </section>
  );
}
