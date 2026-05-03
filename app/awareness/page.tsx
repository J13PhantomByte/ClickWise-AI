import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CyberCard from "@/components/CyberCard";
import CTA from "@/components/CTA";
import { awarenessTopics } from "@/lib/data";

export const metadata = {
  title: "Cybersecurity Awareness"
};

export default function AwarenessPage() {
  return (
    <>
      <PageHero
        eyebrow="Awareness protocol"
        title="Small Habits Block Big Attacks"
        description="Cybersecurity awareness is not about fear. It is about recognizing how everyday choices protect your identity, accounts, files, and community."
        cta={{ label: "Take Cyber Check", href: "/quiz" }}
      />
      <section className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title="Core Awareness Topics"
            description="Each topic opens a practical guide with warning signs, student examples, and safe action checklists."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {awarenessTopics.map((topic) => (
              <CyberCard key={topic.slug} title={topic.title} summary={topic.summary} href={topic.href} icon={topic.icon} />
            ))}
          </div>
          <div className="mt-12 rounded-[2rem] border border-cyan/20 bg-black/25 p-8 text-center">
            <h2 className="font-[var(--font-orbitron)] text-2xl font-black uppercase text-white">Ready to test your reflex?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300">Answer five real-world scenarios and get an instant Cyber Safety Score.</p>
            <div className="mt-6">
              <Link href="/quiz" className="focus-ring rounded-full">
                <CTA label="Start Cyber Check" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
