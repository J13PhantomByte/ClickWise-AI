import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, TriangleAlert } from "lucide-react";
import PageHero from "@/components/PageHero";
import CyberCard from "@/components/CyberCard";
import CTA from "@/components/CTA";
import { awarenessTopics } from "@/lib/data";

export function generateStaticParams() {
  return awarenessTopics.map((topic) => ({ slug: topic.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const topic = awarenessTopics.find((item) => item.slug === params.slug);
  return { title: topic?.title ?? "Awareness Topic" };
}

export default function AwarenessDetailPage({ params }: { params: { slug: string } }) {
  const topic = awarenessTopics.find((item) => item.slug === params.slug);
  if (!topic) notFound();
  const related = awarenessTopics.filter((item) => item.slug !== topic.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Awareness detail" title={topic.title} description={topic.summary} cta={{ label: "Take Cyber Check", href: "/quiz" }} />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 lg:grid-cols-[1fr_0.9fr]">
        <div className="glass rounded-3xl p-6 md:p-8">
          <h2 className="text-2xl font-black text-white">Campus example</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">{topic.example}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-4 flex items-center gap-2 font-black text-white"><TriangleAlert className="h-5 w-5 text-cyan" /> Warning signs</h3>
              <ul className="grid gap-3 text-sm leading-6 text-slate-300">
                {topic.warningSigns?.map((item) => <li key={item} className="rounded-2xl border border-cyan/12 bg-white/[0.03] p-4">{item}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 flex items-center gap-2 font-black text-white"><CheckCircle2 className="h-5 w-5 text-cyan" /> Safe action checklist</h3>
              <ul className="grid gap-3 text-sm leading-6 text-slate-300">
                {topic.checklist?.map((item) => <li key={item} className="rounded-2xl border border-cyan/12 bg-cyan/5 p-4">{item}</li>)}
              </ul>
            </div>
          </div>
          <div className="mt-8">
            <Link href="/quiz" className="focus-ring rounded-full">
              <CTA label="Practice In Cyber Check" />
            </Link>
          </div>
        </div>
        <aside>
          <h2 className="mb-5 text-sm font-black uppercase tracking-[0.24em] text-cyan">Related topics</h2>
          <div className="grid gap-5">
            {related.map((item) => <CyberCard key={item.slug} title={item.title} summary={item.summary} href={item.href} icon={item.icon} />)}
          </div>
        </aside>
      </section>
    </>
  );
}
