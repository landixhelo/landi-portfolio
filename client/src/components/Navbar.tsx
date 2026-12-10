import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";
import { useLanguage } from "../i18n/LanguageContext";
import { getUi } from "../i18n/ui";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang } = useLanguage();
  const t = getUi(lang);

  const links = [
    { to: "/services", label: t.nav.services, kind: "route" },
    { to: "/projects", label: t.nav.work, kind: "route" },
    { to: "/#process", label: t.nav.process, kind: "hash" },
    { to: "/#pricing", label: t.nav.pricing, kind: "hash" },
    { to: "/contact", label: t.nav.contact, kind: "route" },
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-wrap">
        <Logo light />

        <nav
          className={menuOpen ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          {links.map((link) =>
            link.kind === "route" ? (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => (isActive ? "is-active" : undefined)}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ) : (
              <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            )
          )}
          <div className="nav-lang nav-lang--menu">
            <LangSwitch />
          </div>
        </nav>

        <div className="nav-actions">
          <div className="nav-lang nav-lang--bar">
            <LangSwitch />
          </div>
          <Link className="btn btn-primary nav-cta" to="/contact">
            {t.nav.quote}
          </Link>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.close : t.nav.menu}
          >
            <svg
              aria-hidden="true"
              fill="none"
              height="20"
              viewBox="0 0 24 24"
              width="20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
