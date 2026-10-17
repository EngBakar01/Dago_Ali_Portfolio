
const trainings = [
  "Scholarly Writing and Academic Communication",
  "Research Management",
  "Dissemination and Implementation of Research Findings",
  "Open Access Publishing",
  "Pedagogical Skills Training",
];

export default function TrainingSection() {
  return (
    <section
      aria-labelledby="training-title"
      className="border-t border-rule py-10"
    >
      <h2
        id="training-title"
        className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]"
      >
        Professional Training
      </h2>

      <ul className="list-disc space-y-1 pl-[22px]">
        {trainings.map((training) => (
          <li key={training}>{training}</li>
        ))}
      </ul>
    </section>
  );
}
