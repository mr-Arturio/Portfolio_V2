import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ThemeToggleProps, ColorScheme } from "../types/theme";

function Logo() {
  return (
    <div className="logo">
      <span className="logo-name">Artur</span>
      <span className="logo-initial"> T</span>
    </div>
  );
}

function ThemeButton({ theme, toggleTheme }: ThemeToggleProps) {
  const dark = theme === ColorScheme.Dark;
  return (
    <button
      type="button"
      className="icon-button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <Image
        className="icon"
        src={dark ? "/assets/theme_dark.png" : "/assets/theme_light.png"}
        width={32}
        height={32}
        alt=""
      />
    </button>
  );
}

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#publications", label: "Publications" },
  { href: "#contact", label: "Contact" },
];

const Navigation = ({ toggleTheme, theme }: ThemeToggleProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const toggleMenu = () => setMenuOpen((prev) => !prev);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <nav id="desktop-nav">
        <Logo />
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
          <li>
            <ThemeButton theme={theme} toggleTheme={toggleTheme} />
          </li>
        </ul>
      </nav>

      <nav id="hamburger-nav">
        <Logo />
        <div className="hamburger-menu">
          <button
            type="button"
            className={`hamburger-icon ${menuOpen ? "open" : ""}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-links"
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul
            id="mobile-menu-links"
            className={`menu-links ${menuOpen ? "open" : ""}`}
            inert={!menuOpen}
          >
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={closeMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <ThemeButton theme={theme} toggleTheme={toggleTheme} />
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navigation;
