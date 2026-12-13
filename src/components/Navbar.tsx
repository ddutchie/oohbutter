"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";

const links = [
  { label: "The Book", href: "/#the-book" },
  { label: "The Tables", href: "/#the-tables" },
  { label: "Journal", href: "/journal" },
  { label: "About Imke", href: "/about" },
  { label: "Work With Me", href: "/work-with-me" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-cream/95 backdrop-blur sticky top-0 z-50 border-b border-deep-olive/15">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        <Link href="/" aria-label="Ooh Butter home">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium tracking-wide text-deep-olive hover:text-olive transition-colors">
              {l.label}
            </Link>
          ))}
          <Link href="/#join-the-table" className="bg-lemon text-deep-olive text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-olive hover:text-cream transition-colors">
            Join the table
          </Link>
        </nav>
        <div className="flex md:hidden items-center gap-3">
          <Link href="/#join-the-table" className="bg-lemon text-deep-olive text-xs font-semibold px-3 py-2 rounded-full whitespace-nowrap">
            Join the table
          </Link>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="text-2xl text-deep-olive px-2">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-deep-olive/15 px-6 py-4 flex flex-col gap-4 bg-cream">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-base font-medium text-deep-olive">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
