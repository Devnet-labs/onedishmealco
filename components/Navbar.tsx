"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  { href: "#about", label: "Our Story" },
  { href: "#menu", label: "Today's Dish" },
  { href: "#process", label: "How It Works" },
  { href: "#order", label: "Order" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-cream-50/85 backdrop-blur-md shadow-[0_1px_0_rgba(26,18,12,0.06)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container-narrow flex h-20 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 text-terracotta-600 hover:text-terracotta-500 transition-colors">
          <Logo className="h-9 w-9" />
          <span className="font-display text-lg font-semibold tracking-tight text-ink-900">
            OneDishMealCo
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-ink-800/80 transition-colors hover:text-terracotta-600"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#order" className="hidden md:inline-flex btn-primary !py-2.5 !px-5 !text-xs">
          Order on WhatsApp
        </a>

        <button
          className="md:hidden rounded-full p-2 text-ink-900"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-ink-900/10 bg-cream-50">
          <ul className="container-narrow flex flex-col gap-1 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-sm text-ink-800 hover:bg-ink-900/5"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#order"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Order on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
