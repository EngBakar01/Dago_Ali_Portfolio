
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import SiteContainer from "./SiteContainer";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Academic Positions", href: "/academic-positions" },
  { label: "Education", href: "/education" },
  { label: "Presentations", href: "/presentations" },
  { label: "Leadership & Service", href: "/leadership-service" },
  { label: "Contact", href: "/contact" },
];

const academicLinks = [
  { label: "Research", href: "/research" },
  { label: "Publications", href: "/publications" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [academicOpen, setAcademicOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const isAcademicWork = academicLinks.some(
    (item) => pathname === item.href
  );

  // Close menus whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
    setAcademicOpen(false);
  }, [pathname]);

  // Support Escape and clicking outside the navigation.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setAcademicOpen(false);
        setMobileOpen(false);
      }
    }

    function handleOutsideClick(event: PointerEvent) {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setAcademicOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  const linkClass = (href: string) =>
    `block border-b-[3px] py-[18px] text-[0.95rem] font-medium transition-colors hover:text-accent-ink ${
      pathname === href
        ? "border-accent text-accent-ink"
        : "border-transparent text-ink"
    }`;

  function renderLink(item: { label: string; href: string }) {
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          onClick={() => setMobileOpen(false)}
          className={linkClass(item.href)}
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="border-b border-rule"
    >
      <SiteContainer>
        {/* Mobile / tablet menu toggle */}
        <div className="flex min-h-[64px] items-center justify-between lg:hidden">
          <span className="text-sm font-semibold">Menu</span>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="main-navigation"
            onClick={() => {
              setMobileOpen((previous) => !previous);
              setAcademicOpen(false);
            }}
            className="flex h-11 w-11 items-center justify-center border border-rule text-ink hover:text-accent-ink"
          >
            {mobileOpen ? (
              <X size={23} aria-hidden="true" />
            ) : (
              <Menu size={23} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Desktop navigation / collapsible mobile navigation */}
        <div
          id="main-navigation"
          className={`${mobileOpen ? "block" : "hidden"} lg:block`}
        >
          <ul className="flex flex-col lg:flex-row lg:items-center lg:gap-x-7">
            {/* First three links */}
            {navigationLinks.slice(0, 3).map(renderLink)}

            {/* Academic Work dropdown */}
            <li className="relative">
              <button
                type="button"
                aria-expanded={academicOpen}
                aria-controls="academic-work-menu"
                onClick={() => setAcademicOpen((previous) => !previous)}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 border-b-[3px] py-[18px] text-left text-[0.95rem] font-medium transition-colors hover:text-accent-ink lg:w-auto lg:justify-start ${
                  isAcademicWork
                    ? "border-accent text-accent-ink"
                    : "border-transparent text-ink"
                }`}
              >
                Academic Work
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className={`transition-transform ${
                    academicOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                id="academic-work-menu"
                hidden={!academicOpen}
                className={`${
                  academicOpen ? "block" : "hidden"
                } border-l-2 border-soft pl-4 lg:absolute lg:top-full lg:left-0 lg:z-30 lg:min-w-[190px] lg:border lg:border-ink lg:bg-paper lg:p-3 lg:shadow-md`}
              >
                {academicLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={
                      pathname === item.href ? "page" : undefined
                    }
                    onClick={() => {
                      setAcademicOpen(false);
                      setMobileOpen(false);
                    }}
                    className={`block py-3 text-[0.95rem] hover:text-accent-ink ${
                      pathname === item.href
                        ? "text-accent-ink"
                        : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </li>

            {/* Remaining navigation links */}
            {navigationLinks.slice(3).map(renderLink)}
          </ul>
        </div>
      </SiteContainer>
    </nav>
  );
}
