import Link from "next/link";
import { Mail, ShieldCheck } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-cyan/10 bg-night px-4 py-12">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="rounded-2xl border border-cyan/30 bg-cyan/10 p-3 text-cyan">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <p className="font-[var(--font-orbitron)] text-lg font-black text-white">
              ClickWise <span className="text-cyan">AI</span>
            </p>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            Think Before You Click. A cybersecurity awareness campaign for safer, calmer decisions in the AI era.
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-white">Navigate</h2>
          <div className="grid grid-cols-2 gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="focus-ring rounded-lg text-sm text-slate-400 hover:text-cyan">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-white">Contact</h2>
          <Link href="mailto:admin@clickwise.ai" className="focus-ring inline-flex items-center gap-2 rounded-lg text-sm text-slate-300 hover:text-cyan">
            <Mail className="h-4 w-4" />
            admin@clickwise.ai
          </Link>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-slate-500">© 2026 ClickWise AI</p>
        </div>
      </div>
    </footer>
  );
}
