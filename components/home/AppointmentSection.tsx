
import Link from "next/link";

export default function AppointmentSection() {
  return (
    <section
      aria-labelledby="appointment-title"
      className="border-t border-rule py-10"
    >
      <h2
        id="appointment-title"
        className="mb-[22px] font-serif text-[2.05rem] leading-[1.15]"
      >
        Current Appointment
      </h2>

      <div className="grid gap-x-5 gap-y-1 py-[9px] min-[761px]:grid-cols-[150px_1fr]">
        <span className="font-serif text-[1.45rem] leading-[1.3] text-accent-ink">
          2023–present
        </span>

        <div>
          <h3 className="font-serif text-[1.3rem] leading-[1.3]">
            Director, University Language Centre
          </h3>

          <p>Jamhuriya University of Science and Technology</p>

          <p className="mt-[6px] text-[0.92rem] text-muted">
            Leads academic programs, language testing and quality
            assurance, and the centre&apos;s partnerships and outreach.
          </p>
        </div>
      </div>

      <Link
        href="/academic-positions"
        className="mt-[18px] inline-block text-[0.95rem] font-semibold text-accent-ink hover:underline"
      >
        All academic positions →
      </Link>
    </section>
  );
}
