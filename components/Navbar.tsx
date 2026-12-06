"use client";

import { useState } from "react";
import { Logo } from "@/components/Logo";
import { brand } from "@/lib/brand";

const links = [
  { href: "#vision", label: "What we deliver" },
  { href: "#services", label: "Capabilities" },
  { href: "#industries", label: "Industries" },
  { href: "#partner", label: "How we partner" },
  { href: "#why", label: "Why us" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <header className="header">
      <nav className="wrap nav" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label={`${brand.fullName} home`} onClick={closeMenu}>
          <Logo />
        </a>
        <button
          className="menu"
          type="button"
          id="menu"
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <div className={`links${open ? " open" : ""}`} id="links">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="btn" href="#contact" onClick={closeMenu}>
            Let&apos;s reimagine
          </a>
        </div>
      </nav>
    </header>
  );
}
