
const qualifications = [
  {
    year: "Ongoing",
    degree: "PhD in Applied Linguistics",
    institution: "Laikipia University, Kenya",
  },
  {
    year: "2019",
    degree: "Master of Arts in Applied Linguistics",
    institution: "Islamic University in Uganda, Mbale",
  },
  {
    year: "2007",
    degree: "Bachelor of Arts in Education (English & Literature)",
    institution: "Islamic University in Uganda, Mbale",
  },
  {
    year: "2003",
    degree: "Uganda Advanced Certificate of Education (UACE)",
    institution: "Rock High School, Tororo",
  },
  {
    year: "1998",
    degree: "Uganda Ordinary Certificate of Education (UCE)",
    institution: "Bugembe Islamic Institute, Jinja",
  },
];

export default function QualificationsSection() {
  return (
    <section aria-labelledby="qualifications-title " className="border-t border-rule py-10">
      <h2
        id="qualifications-title"
        className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]"
      >
        Academic Qualifications
      </h2>

      {qualifications.map(({ year, degree, institution }) => (
        <div
          key={degree}
          className="grid gap-x-5 gap-y-1 py-[9px] min-[761px]:grid-cols-[150px_1fr]"
        >
          <span className="font-serif text-[1.45rem] leading-[1.3] text-accent-ink">
            {year}
          </span>
          <div>
            <h3 className="font-serif text-[1.3rem] leading-[1.3]">
              {degree}
            </h3>
            <p>{institution}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
