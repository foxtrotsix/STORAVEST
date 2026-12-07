"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";

const links = [
  ["tentang", "Tentang"],
  ["produk", "Produk"],
  ["layanan", "Layanan"],
  ["faq", "FAQ"],
];

export default function Header() {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const initial = saved
      ? saved === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = initial ? "dark" : "light";
    setDark(initial);
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("theme", next ? "dark" : "light");
  };
  const navigate = (id, event) => {
    setOpen(false);
    const targetProgress = { tentang: 0, produk: 0.66 }[id];
    const story = document.querySelector("[data-horizontal-story]");
    if (
      targetProgress === undefined ||
      !story ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;
    event.preventDefault();
    const top = story.offsetTop + (story.offsetHeight - innerHeight) * targetProgress;
    lenis ? lenis.scrollTo(top) : scrollTo({ top });
    history.replaceState(null, "", `#${id}`);
  };
  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="nav wrap">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <img
            src="/logo-storavest.png"
            alt=""
            className="brandLogo"
            width={32}
            height={32}
          />
          StoraVest
        </a>
        <nav className={open ? "open" : ""} aria-label="Navigasi utama">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={(event) => navigate(id, event)}>
              {label}
            </a>
          ))}
          <button
            className="themeToggle"
            onClick={toggleTheme}
            aria-label={`Gunakan mode ${dark ? "terang" : "gelap"}`}
            title={`Mode ${dark ? "terang" : "gelap"}`}
          >
            {dark ? "☀" : "☾"}
          </button>
          <a className="navCta" href="https://storavest-1nx.pages.dev/login" onClick={() => setOpen(false)}>
            Mulai sekarang <span>↗</span>
          </a>
        </nav>
        <button
          className="menu"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Buka menu"
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
