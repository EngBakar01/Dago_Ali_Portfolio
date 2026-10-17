
import Link from "next/link";

export default function ProfileHero() {
  return (
    <section
      aria-labelledby="profile-title"
      className="flex flex-col items-start gap-5 pb-10 min-[761px]:flex-row min-[761px]:gap-[34px]"
    >
      <div
        aria-hidden="true"
        className="flex h-[168px] w-[140px] shrink-0 items-center justify-center bg-accent font-serif text-[3.4rem] text-white min-[761px]:h-[215px] min-[761px]:w-[179px] min-[761px]:text-[4.4rem]"
      >
        DA
      </div>

      <div>
        <h1
          id="profile-title"
          className="font-serif text-2xl leading-snug"
        >
          Dago Ali, MA
        </h1>

        <p className="mt-1 font-serif text-[1.3rem] leading-normal">
          <span className="text-accent-ink">Director</span>,
          University Language Centre (ULC)
          <br />
          Jamhuriya University of Science and Technology
          <br />
          Mogadishu, Somalia
        </p>

        <p className="mt-[14px] max-w-[620px] text-base">
          Academic and language-education leader with over
          10 years of experience in English language teaching,
          curriculum development, academic administration
          and research supervision.
        </p>

        <div className="mt-[18px] flex flex-wrap gap-x-[30px] gap-y-2 text-[0.95rem] font-semibold">
          <Link
            href="/research"
            className="text-accent-ink hover:underline"
          >
            View Research →
          </Link>

          <Link
            href="/academic-positions"
            className="text-accent-ink hover:underline"
          >
            Download CV →
          </Link>
        </div>
      </div>
    </section>
  );
}
