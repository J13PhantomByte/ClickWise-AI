import Image from "next/image";
import Link from "next/link";
import { LockKeyhole, MousePointerClick, ShieldCheck } from "lucide-react";
import CTA from "@/components/CTA";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-32 md:pt-40">
      <div className="absolute inset-x-0 top-24 mx-auto h-96 max-w-5xl bg-radial-cyan opacity-70 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-xs font-black uppercase tracking-[0.28em] text-cyan">
            <ShieldCheck className="h-4 w-4" />
            Stay Safe & Anonymous in the AI Era
          </p>
          <h1 className="font-[var(--font-orbitron)] text-5xl font-black uppercase leading-[0.98] text-white md:text-7xl xl:text-8xl">
            THINK BEFORE YOU CLICK
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            ClickWise AI helps students and digital communities spot phishing links, AI scams, weak habits, and privacy traps before they become incidents.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/quiz" className="focus-ring rounded-full">
              <CTA label="Start Cyber Check" />
            </Link>
            <Link href="/tips" className="focus-ring rounded-full">
              <CTA label="Learn Safe Habits" variant="secondary" />
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute inset-8 rounded-full bg-cyan/20 blur-3xl" aria-hidden="true" />
          <div className="glass relative overflow-hidden rounded-[2rem] p-5">
            <div className="mb-4 flex items-center justify-between text-xs font-black uppercase tracking-[0.22em] text-cyan">
              <span>Anonymous Shield</span>
              <span>AI Era</span>
            </div>
            <Image
              src="/logo.png"
              alt="ClickWise AI shield, cursor, and anonymous cyber identity"
              width={650}
              height={650}
              priority
              className="rounded-3xl border border-cyan/10 bg-night object-cover"
            />
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                { label: "Link Scan", icon: MousePointerClick },
                { label: "Privacy", icon: LockKeyhole },
                { label: "Awareness", icon: ShieldCheck }
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-cyan/15 bg-white/[0.03] p-4">
                  <item.icon className="mx-auto h-5 w-5 text-cyan" />
                  <p className="mt-2 text-[0.65rem] font-black uppercase tracking-[0.16em] text-slate-300">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
