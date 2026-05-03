import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CyberCard from "@/components/CyberCard";
import CTA from "@/components/CTA";
import { aiThreats } from "@/lib/data";

export function generateStaticParams() {
  return aiThreats.map((threat) => ({ slug: threat.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const threat = aiThreats.find((item) => item.slug === params.slug);
  return { title: threat?.title ?? "AI Threat" };
}

export default function AIThreatDetailPage({ params }: { params: { slug: string } }) {
  const threat = aiThreats.find((item) => item.slug === params.slug);
  if (!threat) notFound();
  const related = aiThreats.filter((item) => item.slug !== threat.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="AI threat detail" title={threat.title} description={threat.summary} cta={{ label: "Review Safe Habits", href: "/tips" }} />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 lg:grid-cols-[1fr_0.9fr]">
        <div className="glass rounded-3xl p-6 md:p-8">
          {[
            ["What it is", threat.whatItIs],
            ["Why it is dangerous", threat.whyDangerous],
            ["Simple example", threat.example]
          ].map(([title, text]) => (
            <div key={title} className="border-b border-cyan/10 py-6 first:pt-0 last:border-b-0">
              <h2 className="text-xl font-black text-white">{title}</h2>
              <p className="mt-3 text-base leading-8 text-slate-300">{text}</p>
            </div>
          ))}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-cyan/14 bg-white/[0.03] p-5">
              <h3 className="font-black text-white">Red flags</h3>
              <ul className="mt-4 grid gap-3 text-sm text-slate-300">{threat.redFlags?.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="rounded-3xl border border-cyan/14 bg-cyan/5 p-5">
              <h3 className="font-black text-white">What users should do</h3>
              <ul className="mt-4 grid gap-3 text-sm text-slate-300">{threat.actions?.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
          <div className="mt-8">
            <Link href="/tips" className="focus-ring rounded-full">
              <CTA label="Build Safe Habits" />
            </Link>
          </div>
        </div>
        <aside>
          <h2 className="mb-5 text-sm font-black uppercase tracking-[0.24em] text-cyan">Related AI threats</h2>
          <div className="grid gap-5">{related.map((item) => <CyberCard key={item.slug} title={item.title} summary={item.summary} href={item.href} icon={item.icon} />)}</div>
        </aside>
      </section>
    </>
  );
}
