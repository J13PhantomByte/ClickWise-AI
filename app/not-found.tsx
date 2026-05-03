import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import CTA from "@/components/CTA";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 py-24 text-center">
      <div className="glass mb-8 rounded-3xl p-6 text-cyan shadow-glow">
        <ShieldAlert className="h-12 w-12" />
      </div>
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.32em] text-cyan">Signal lost</p>
      <h1 className="font-[var(--font-orbitron)] text-4xl font-black uppercase text-white md:text-6xl">
        Page Not Found
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
        This route does not exist in the ClickWise AI protocol. Return to a verified page and keep moving safely.
      </p>
      <div className="mt-8">
        <Link href="/" className="focus-ring rounded-full">
          <CTA label="Return Home" />
        </Link>
      </div>
    </section>
  );
}
