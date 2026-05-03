import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CyberCard from "@/components/CyberCard";
import CTA from "@/components/CTA";
import { tips } from "@/lib/data";

export function generateStaticParams() {
  return tips.map((tip) => ({ slug: tip.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const tip = tips.find((item) => item.slug === params.slug);
  return { title: tip?.title ?? "Safe Habit" };
}

export default function TipDetailPage({ params }: { params: { slug: string } }) {
  const tip = tips.find((item) => item.slug === params.slug);
  if (!tip) notFound();
  const related = tips.filter((item) => item.slug !== tip.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Safe habit guide" title={tip.title} description={tip.summary} cta={{ label: "Take Cyber Check", href: "/quiz" }} />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 lg:grid-cols-[1fr_0.9fr]">
        <div className="glass rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black text-white">Practical explanation</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            This habit lowers the chance that a rushed click, shared device, leaked password, or fake support message can turn into account takeover.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-cyan/14 bg-white/[0.03] p-5">
              <h3 className="font-black text-white">Step-by-step guide</h3>
              <ol className="mt-4 grid list-decimal gap-3 pl-5 text-sm leading-6 text-slate-300">
                {tip.guide?.map((item) => <li key={item}>{item}</li>)}
              </ol>
            </div>
            <div className="rounded-3xl border border-cyan/14 bg-white/[0.03] p-5">
              <h3 className="font-black text-white">Common mistakes</h3>
              <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-300">{tip.mistakes?.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="rounded-3xl border border-cyan/14 bg-cyan/5 p-5">
              <h3 className="font-black text-white">Quick checklist</h3>
              <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-300">{tip.checklist?.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
          <div className="mt-8">
            <Link href="/quiz" className="focus-ring rounded-full">
              <CTA label="Test This Habit" />
            </Link>
          </div>
        </div>
        <aside>
          <h2 className="mb-5 text-sm font-black uppercase tracking-[0.24em] text-cyan">Related tips</h2>
          <div className="grid gap-5">{related.map((item) => <CyberCard key={item.slug} title={item.title} summary={item.summary} href={item.href} icon={item.icon} />)}</div>
        </aside>
      </section>
    </>
  );
}
