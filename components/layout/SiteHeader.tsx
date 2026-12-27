"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { profile } from "@/data/profile";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className="container header-inner">
        <Link className="wordmark" href="/" onClick={() => setOpen(false)} aria-label="Nhan Tran, home">
          <svg width="28" height="30" viewBox="0 0 28 30" fill="none" aria-hidden="true">
            <path d="M14 8C1 3 2 27 14 28C26 27 27 3 14 8Z" fill="currentColor" />
            <path d="M14 8C12 3 17 1 22 2C21 7 18 9 14 8Z" fill="#84cdbd" />
            <path d="M9 12C7 14 7 17 8 18" stroke="#e9ddff" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>nhan tran<span className="wordmark-dot">.</span></span>
        </Link>
        <button
          ref={toggleRef}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <nav
          id="site-navigation"
          aria-label="Main navigation"
          className={`site-nav${open ? " is-open" : ""}`}
        >
          <Link href="/resume" aria-current={pathname === "/resume" ? "page" : undefined} onClick={() => setOpen(false)}>Resume</Link>
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={() => setOpen(false)}>Home</Link>
          <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined} onClick={() => setOpen(false)}>About</Link>
          <Link href="/play" aria-current={pathname === "/play" ? "page" : undefined} onClick={() => setOpen(false)}>Fruit Lab</Link>
          <a className="nav-contact" href={`mailto:${profile.email}`} onClick={() => setOpen(false)}>Let’s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  );
}
