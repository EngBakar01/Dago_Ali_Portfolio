
import Image from "next/image";
import Link from "next/link";

export default function ProfileHero() {
  return (
    <section
      aria-labelledby="profile-title"
      className="flex flex-col items-start gap-7 pb-10 min-[761px]:flex-row min-[761px]:gap-10"
    >
      <div className="relative aspect-[4/5] w-[220px] shrink-0 overflow-hidden bg-soft max-[760px]:w-full max-[760px]:max-w-[300px] min-[761px]:w-[260px]">
        <Image
          src="/images/Dago.webp"
          alt="Portrait of Dago Ali"
          fill
          priority
          sizes="(max-width: 760px) 300px, 260px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h1
          id="profile-title"
          className="font-serif text-[2rem] leading-[1.15]"
        >
          Dago Ali, MA
        </h1>

        <p className="mt-3 font-serif text-[1.35rem] leading-normal">
          <span className="text-accent-ink">Director</span>,
          University Language Centre (ULC)
          <br />
          Jamhuriya University of Science and Technology
          <br />
          Mogadishu, Somalia
        </p>

        <p className="mt-5 max-w-[620px] text-base">
          Academic and language-education leader with over
          10 years of experience in English language teaching,
          curriculum development, academic administration
          and research supervision.
        </p>
        
        <div className="mt-6 flex flex-wrap gap-x-[30px] gap-y-2 text-[0.95rem] font-semibold">
        <Link
            href="/academic-positions"
            className="text-accent-ink hover:underline"
        >
            Academic Positions →
        </Link>

        <a
            href="/documents/Dago-Ali-CV.pdf"
            download="Dago-Ali-CV.pdf"
            className="text-accent-ink hover:underline"
        >
            Download CV ↓
        </a>
        </div>

      </div>
    </section>
  );
}
