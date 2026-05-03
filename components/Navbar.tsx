"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navLinks } from "@/lib/data";
import CTA from "@/components/CTA";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cyan/10 bg-night/82 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        <Link href="/" onClick={() => setOpen(false)} className="focus-ring flex items-center gap-3 rounded-full">
          <Image src="/logo.png" alt="ClickWise AI logo" width={44} height={44} className="rounded-xl" priority />
          <span className="font-[var(--font-orbitron)] text-sm font-black text-white">
            ClickWise <span className="text-cyan">AI</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`focus-ring rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] transition ${
                  active ? "bg-cyan/12 text-cyan" : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <Link href="/quiz" className="focus-ring rounded-full">
            <CTA label="Start Cyber Check" />
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="focus-ring rounded-full border border-cyan/30 bg-white/5 p-3 text-cyan lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-cyan/10 bg-night/96 px-4 pb-5 pt-2 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring rounded-2xl px-4 py-3 text-sm font-bold uppercase tracking-[0.14em] text-slate-200 transition hover:bg-cyan/10 hover:text-cyan"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
