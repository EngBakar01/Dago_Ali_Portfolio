
const languages = [
  ["English", "Full professional proficiency"],
  ["Lusoga", "Full professional proficiency"],
  ["Luganda", "Full professional proficiency"],
  ["Kiswahili", "Intermediate speaking and reading; basic writing"],
  ["Lumasaba", "Intermediate speaking and reading; basic writing"],
];

export default function LanguagesSection() {
  return (
    <section
      aria-labelledby="languages-title"
      className="border-t border-rule py-10"
    >
      <h2
        id="languages-title"
        className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]"
      >
        Language Proficiency
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[0.96rem]">
          <thead>
            <tr>
              {["Language", "Level"].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="border-b border-ink py-[11px] pr-[14px] text-left font-serif text-[1.05rem] font-normal"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {languages.map(([language, level]) => (
              <tr key={language}>
                <td className="border-b border-soft py-[11px] pr-[14px] align-top">
                  {language}
                </td>
                <td className="border-b border-soft py-[11px] pr-[14px] align-top">
                  {level}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
