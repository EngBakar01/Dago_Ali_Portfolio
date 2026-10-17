
import Link from "next/link";

export default function CollaborationSection() {
  return (
    <section
      aria-labelledby="collaboration-title"
      className="pb-10"
    >
      <div className="border border-ink px-5 py-6 min-[761px]:px-8 min-[761px]:py-[30px]">
        <h2
          id="collaboration-title"
          className="mb-3 font-serif text-[2.05rem] leading-[1.15]"
        >
          Open to collaboration
        </h2>

        <p className="mb-[18px]">
          Academic collaboration, research enquiries,
          institutional partnerships and professional
          communication.
        </p>

        <Link
          href="/contact"
          className="text-[0.95rem] font-semibold text-accent-ink hover:underline"
        >
          Get in touch →
        </Link>
      </div>
    </section>
  );
}
