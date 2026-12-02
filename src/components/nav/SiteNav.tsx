"use client";

import { useEffect, useState } from "react";

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about", wide: true },
  { label: "Contact", href: "#contact" },
];

/** Sections the bar goes dark over: the rooms and the in-between scenes. */
const DARK = "[data-host-dark], [data-nav-dark]";

/**
 * The hero's own top line, pinned once the hero has scrolled away (while it's
 * on screen, the hero carries the menu itself). Over a dark section it turns
 * to smoked glass with light text, so it doesn't sit as a pale strip across
 * the night sky or the cinema.
 */
export default function SiteNav() {
  const [shown, setShown] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    const darks = Array.from(document.querySelectorAll(DARK));
    const check = () => {
      const end = hero ? hero.getBoundingClientRect().bottom : 0;
      setShown(end <= 80);
      // The bar's middle line (~28px down) decides: whatever section is under it.
      setDark(
        darks.some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= 28 && r.bottom > 28;
        }),
      );
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-[translate,transform,background-color,border-color] duration-300 [transition-timing-function:var(--ease-land)] ${shown ? "translate-y-0" : "-translate-y-full"} ${dark ? "border-white/12 bg-[rgba(12,10,18,0.72)]" : "border-hairline bg-film/88"}`}
      inert={!shown}
      data-part="Nav"
    >
      <nav className="mx-auto flex max-w-[calc(1312px+2*var(--gutter))] items-center justify-between px-[var(--gutter)] py-3.5" aria-label="Main">
        <a href="#top" className={`type-label transition-colors duration-300 ${dark ? "text-[#f1ece2]" : "text-ink"}`}>
          Diwakar Mishra
        </a>
        <ul className={`type-label flex items-center gap-5 transition-colors duration-300 min-[900px]:gap-8 ${dark ? "text-[#f1ece2]" : "text-ink"}`}>
          {NAV_LINKS.map((l) => (
            <li key={l.href} className={l.wide ? "max-[560px]:hidden" : undefined}>
              <a href={l.href} className={dark ? "hover:text-signal" : "hover:text-signal-ink"}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/Diwakar-Mishra-Resume.pdf" target="_blank" rel="noreferrer" className={dark ? "hover:text-signal" : "hover:text-signal-ink"}>
              Resume ↗
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
