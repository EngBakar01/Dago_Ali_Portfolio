
import Link from "next/link";
import SiteContainer from "./SiteContainer";
import CurrentYear from "@/components/ui/CurrentYear";

const pages = [
  { label: "Home", href: "/" },
  { label: "Academic Positions", href: "/academic-positions" },
  { label: "Education", href: "/education" },
  { label: "Research", href: "/research" },
  { label: "Publications", href: "/publications" },
];

const more = [
  { label: "Presentations", href: "/presentations" },
  { label: "Leadership & Service", href: "/leadership-service" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-rule py-[34px] text-[0.92rem] text-muted">
      <SiteContainer>
        <div className="mb-[26px] grid gap-7 min-[761px]:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="mb-[6px] font-serif text-[1.2rem] text-ink">
              Dago Ali, MA
            </p>
            <p>
              Director, University Language Centre
              <br />
              Jamhuriya University of Science and Technology
              <br />
              Mogadishu, Somalia
            </p>
          </div>

          <div>
            <h2 className="mb-[6px] font-serif text-[1.2rem] text-ink">
              Pages
            </h2>
            <ul>
              {pages.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="block py-[2px] text-ink hover:text-accent-ink"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-[6px] font-serif text-[1.2rem] text-ink">
              More
            </h2>
            <ul>
              {more.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="block py-[2px] text-ink hover:text-accent-ink"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="mailto:dago@just.edu.so"
                  className="block py-[2px] text-ink hover:text-accent-ink"
                >
                  dago@just.edu.so
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="border-t border-soft pt-[18px] text-center">
          © <CurrentYear /> Dago Ali
        </p>
      </SiteContainer>
    </footer>
  );
}
