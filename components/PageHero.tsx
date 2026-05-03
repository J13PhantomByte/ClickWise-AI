import Link from "next/link";
import CTA from "@/components/CTA";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  cta?: { label: string; href: string };
};

export default function PageHero({ eyebrow, title, description, cta }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden px-4 pt-32 md:pt-40">
      <div className="absolute inset-x-0 top-20 mx-auto h-64 max-w-4xl bg-radial-cyan opacity-60 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl border-b border-cyan/10 pb-16">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.34em] text-cyan">{eyebrow}</p>
        <h1 className="max-w-5xl font-[var(--font-orbitron)] text-4xl font-black uppercase leading-tight text-white md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">{description}</p>
        {cta ? (
          <div className="mt-8">
            <Link href={cta.href} className="focus-ring rounded-full">
              <CTA label={cta.label} />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
