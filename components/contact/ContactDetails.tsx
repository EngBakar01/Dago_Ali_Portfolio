
const details = [
  ["Name", "Dago Ali"],
  ["Role", "Director, University Language Centre"],
  ["Institution", "Jamhuriya University of Science and Technology"],
  ["Location", "Mogadishu, Somalia"],
];

export default function ContactDetails() {
  return (
    <section className="border-t border-rule py-10">
      <h2 className="mb-[22px] font-serif text-[2.05rem]">
        Professional Contact Details
      </h2>

      <dl className="grid gap-x-5 gap-y-[10px] min-[761px]:grid-cols-[150px_1fr]">
        {details.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="font-semibold">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}

        <dt className="font-semibold">Institutional email</dt>
        <dd>
          <a href="mailto:dago@just.edu.so" className="text-accent-ink">
            dago@just.edu.so
          </a>
        </dd>

        <dt className="font-semibold">Alternative email</dt>
        <dd>
          <a href="mailto:dagoaliumar@gmail.com" className="text-accent-ink">
            dagoaliumar@gmail.com
          </a>
        </dd>

        <dt className="font-semibold">Phone</dt>
        <dd>
          <a href="tel:+252770887522" className="text-accent-ink">
            +252 770887522
          </a>
        </dd>

        <dt className="font-semibold">WhatsApp</dt>
        <dd>
          <a
            href="https://wa.me/256704906193"
            className="text-accent-ink"
            target="_blank"
            rel="noopener noreferrer"
          >
            +256 704 906 193
          </a>
        </dd>
      </dl>
    </section>
  );
}
