"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams, usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/meilleurs-sites", label: "Opérateurs" },
  { href: "/avantages", label: "Avantages" },
  { href: "/comment-parier", label: "Comment Parier" },
  { href: "/faq", label: "FAQ" },
];

export const FloatingNav = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const gclid = searchParams.get("gclid") ?? undefined;

  const basePartnerUrl = "https://www.unibet.fr/";
  const partnerUrl = gclid
    ? `${basePartnerUrl}${gclid}`
    : basePartnerUrl;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07030a]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-44 h-14 flex items-center justify-center p-1.5">
            <Image src="/logo.png" alt="Victoresse Logo" width={176} height={64} className="object-contain" />
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-space hover:text-[var(--cyan)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
        

          <button
            type="button"
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg border border-white/10 hover:border-[var(--cyan)]/40 transition-colors"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`block h-0.5 w-5 bg-white transition-all duration-300 ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-white my-1 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition-all duration-300 ${menuOpen ? "-translate-y-[5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <>
          <button
            type="button"
            className="md:hidden fixed inset-0 top-[73px] bg-black/60 z-40"
            aria-label="Fermer le menu"
            onClick={() => setMenuOpen(false)}
          />
          <nav className="md:hidden relative z-50 border-t border-white/10 bg-[#07030a]/98 backdrop-blur-md px-6 py-5 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-space text-base text-gray-200 hover:text-[var(--cyan)] py-3 border-b border-white/5 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </>
      )}
    </header>
  );
};
