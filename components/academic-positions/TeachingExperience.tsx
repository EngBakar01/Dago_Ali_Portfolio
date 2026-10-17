
const subjects = [
  "Linguistics",
  "Communication Skills",
  "English Language Studies",
  "Teaching-module and instructional-material development",
];

export default function TeachingExperience() {
  return (
    <section className="border-t border-rule py-10">
      <h2 className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]">
        Teaching Experience
      </h2>

      <ul className="list-disc space-y-1 pl-[22px]">
        {subjects.map((subject) => (
          <li key={subject}>{subject}</li>
        ))}
      </ul>
    </section>
  );
}
