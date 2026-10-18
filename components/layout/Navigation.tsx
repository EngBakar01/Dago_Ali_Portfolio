
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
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
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navRef = useRef<HTMLElement>(null);

  const isAcademicWork = academicLinks.some(
    (item) => item.href === pathname
  );

  function closeMenus() {
    setMobileOpen(false);
    setAcademicOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setAcademicOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    }

    function handleOutsideClick(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) {
        setAcademicOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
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
    `block border-b-[3px] py-[18px] text-[0.95rem] font-medium hover:text-accent-ink ${
      pathname === href
        ? "border-accent text-accent-ink"
        : "border-transparent text-ink"
    }`;

  const renderLink = (item: { label: string; href: string }) => (
    <li key={item.href}>
      <Link
        href={item.href}
        aria-current={pathname === item.href ? "page" : undefined}
        onClick={closeMenus}
        className={linkClass(item.href)}
      >
        {item.label}
      </Link>
    </li>
  );

  const desktopHover = () =>
    window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine)"
    ).matches;

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="border-b border-rule"
    >
      <SiteContainer>
        {/* Mobile controls */}
        <div className="flex min-h-16 items-center justify-between lg:hidden">
          <span className="text-sm font-semibold">Menu</span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              aria-controls="navigation-search"
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex h-11 w-11 items-center justify-center border border-rule"
            >
              {searchOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Search size={20} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="main-navigation"
              onClick={() => {
                setMobileOpen(!mobileOpen);
                setAcademicOpen(false);
              }}
              className="flex h-11 w-11 items-center justify-center border border-rule"
            >
              {mobileOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {/* Navigation links */}
        <div
          id="main-navigation"
          className={`${mobileOpen ? "block" : "hidden"} lg:block`}
        >
          <ul className="flex flex-col lg:flex-row lg:items-center lg:gap-x-7">
            {navigationLinks.slice(0, 3).map(renderLink)}

            {/* Academic Work dropdown */}
            <li
              className="relative"
              onMouseEnter={() => {
                if (desktopHover()) setAcademicOpen(true);
              }}
              onMouseLeave={() => {
                if (desktopHover()) setAcademicOpen(false);
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setAcademicOpen(false);
                }
              }}
            >
              <button
                type="button"
                aria-expanded={academicOpen}
                aria-controls="academic-work-menu"
                onClick={() => setAcademicOpen(!academicOpen)}
                className={`flex w-full items-center justify-between gap-2 border-b-[3px] py-[18px] text-[0.95rem] font-medium hover:text-accent-ink lg:w-auto ${
                  isAcademicWork
                    ? "border-accent text-accent-ink"
                    : "border-transparent text-ink"
                }`}
              >
                Academic Work
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className={academicOpen ? "rotate-180" : ""}
                />
              </button>

              <div
                id="academic-work-menu"
                hidden={!academicOpen}
                className={`${academicOpen ? "block" : "hidden"} border-l-2 border-soft pl-4 lg:absolute lg:top-full lg:left-0 lg:z-30 lg:min-w-[190px] lg:border lg:border-ink lg:bg-paper lg:p-3 lg:shadow-md`}
              >
                {academicLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={
                      pathname === item.href ? "page" : undefined
                    }
                    onClick={closeMenus}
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

            {navigationLinks.slice(3).map(renderLink)}

            {/* Desktop search button */}
            <li className="hidden lg:ml-auto lg:block">
              <button
                type="button"
                aria-label={searchOpen ? "Close search" : "Open search"}
                aria-expanded={searchOpen}
                aria-controls="navigation-search"
                onClick={() => setSearchOpen(!searchOpen)}
                className="flex h-11 w-11 items-center justify-center text-ink hover:text-accent-ink"
              >
                {searchOpen ? (
                  <X size={20} aria-hidden="true" />
                ) : (
                  <Search size={20} aria-hidden="true" />
                )}
              </button>
            </li>
          </ul>
        </div>

        {/* Expandable search bar */}
        {searchOpen && (
          <form
            id="navigation-search"
            action="/search"
            method="get"
            role="search"
            className="flex gap-3 border-t border-soft py-4"
          >
            {/* Remember the page where searching started */}
            <input
              type="hidden"
              name="from"
              value={pathname === "/search" ? "/" : pathname}
            />

            <label
              htmlFor="navigation-search-input"
              className="sr-only"
            >
              Search website
            </label>

            <div className="relative min-w-0 flex-1">
              <input
                id="navigation-search-input"
                name="q"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                required
                minLength={2}
                maxLength={80}
                placeholder="Search the entire portfolio..."
                className="w-full border border-rule bg-paper px-4 py-3 pr-12 text-ink"
              />

              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search input"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-accent-ink"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="bg-ink px-5 py-3 font-medium text-paper hover:bg-accent-ink"
            >
              Search
            </button>
          </form>
        )}
      </SiteContainer>
    </nav>
  );
}
