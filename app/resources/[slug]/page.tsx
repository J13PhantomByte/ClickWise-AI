import { notFound } from "next/navigation";
import CyberCard from "@/components/CyberCard";
import PageHero from "@/components/PageHero";
import { resources } from "@/lib/data";

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const resource = resources.find((item) => item.slug === params.slug);
  return { title: resource?.title ?? "Resource" };
}

export default function ResourceDetailPage({ params }: { params: { slug: string } }) {
  const resource = resources.find((item) => item.slug === params.slug);
  if (!resource) notFound();
  const related = resources.filter((item) => item.slug !== resource.slug);

  return (
    <>
      <PageHero eyebrow="Resource detail" title={resource.title} description={resource.summary} />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 lg:grid-cols-[1fr_0.9fr]">
        <div className="glass rounded-3xl p-6 md:p-8">
          <div className="rounded-[2rem] border border-cyan/20 bg-black/30 p-8">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-cyan">Preview</p>
            <h2 className="mt-4 font-[var(--font-orbitron)] text-3xl font-black uppercase text-white">{resource.title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">{resource.resourceFor}</p>
          </div>
          <div className="mt-8">
            <h3 className="text-xl font-black text-white">Key points</h3>
            <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-300">
              {resource.keyPoints?.map((point) => <li key={point} className="rounded-2xl border border-cyan/12 bg-white/[0.03] p-4">{point}</li>)}
            </ul>
          </div>
          <button
            type="button"
            disabled
            className="mt-8 inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-full border border-cyan/20 bg-white/5 px-5 py-3 text-sm font-black uppercase tracking-[0.16em] text-slate-400"
          >
            Download resource placeholder
          </button>
        </div>
        <aside>
          <h2 className="mb-5 text-sm font-black uppercase tracking-[0.24em] text-cyan">Related resources</h2>
          <div className="grid gap-5">{related.map((item) => <CyberCard key={item.slug} title={item.title} summary={item.summary} href={item.href} icon={item.icon} />)}</div>
        </aside>
      </section>
    </>
  );
}
