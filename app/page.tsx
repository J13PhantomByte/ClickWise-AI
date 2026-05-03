import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import CyberCard from "@/components/CyberCard";
import CTA from "@/components/CTA";
import { aiThreats, awarenessTopics, previewLinks } from "@/lib/data";

export default function HomePage() {
  const whyCards = [
    awarenessTopics.find((item) => item.slug === "phishing-links"),
    awarenessTopics.find((item) => item.slug === "forgotten-logout"),
    awarenessTopics.find((item) => item.slug === "weak-passwords"),
    aiThreats.find((item) => item.slug === "ai-generated-scams")
  ].filter(Boolean);

  return (
    <>
      <Hero />
      <section className="px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="One click can open the wrong door"
            title="Why Cyber Habits Matter"
            description="Modern threats exploit ordinary behavior: a rushed login, a reused password, a forgotten logout, or a message that sounds familiar."
            align="center"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyCards.map((card) => (
              <CyberCard key={card!.href} title={card!.title} summary={card!.summary} href={card!.href} icon={card!.icon} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black/25 px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Mission modules"
            title="Train Your Click Instinct"
            description="Explore the main ClickWise AI tools and lessons. Each module opens a dedicated page built for practice, not passive scrolling."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {previewLinks.map((item) => (
              <CyberCard key={item.href} title={item.title} summary={item.summary} href={item.href} icon={item.icon} meta="Open" />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-cyan/25 bg-cyan/10 p-8 text-center shadow-glow md:p-12">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.32em] text-cyan">Final protocol</p>
          <h2 className="font-[var(--font-orbitron)] text-3xl font-black uppercase text-white md:text-5xl">
            Your Data. Your Responsibility.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">
            ClickWise AI helps you pause, verify, and move through the AI era with sharper judgment and better privacy habits.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/quiz" className="focus-ring rounded-full">
              <CTA label="Join The Mission" />
            </Link>
            <Link href="/resources" className="focus-ring rounded-full">
              <CTA label="View Resources" variant="secondary" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
