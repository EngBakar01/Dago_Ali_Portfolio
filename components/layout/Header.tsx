
import Link from "next/link";
import SiteContainer from "./SiteContainer";

export default function Header() {
  return (
    <header className="border-b-2 border-ink pt-[72px] pb-7 max-[760px]:pt-11">
      <SiteContainer>
        <p className="font-serif text-[clamp(3.4rem,10vw,6.6rem)] leading-[0.95] tracking-[-0.03em]">
          <Link
            href="/"
            className="text-ink no-underline"
          >
            Dago Ali
          </Link>
        </p>

        <p className="mt-4 text-[1.05rem] italic text-ink">
          Welcome to my personal website
        </p>
      </SiteContainer>
    </header>
  );
}
