import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CyberCard from "@/components/CyberCard";
import { aiThreats } from "@/lib/data";

export const metadata = {
  title: "AI Threats"
};

export default function AIThreatsPage() {
  return (
    <>
      <PageHero
        eyebrow="AI threat evolution"
        title="Scams Are Getting Smarter"
        description="AI can generate convincing voices, polished phishing messages, fake identities, and realistic screenshots. ClickWise AI turns those risks into recognizable patterns."
        cta={{ label: "Review Safe Habits", href: "/tips" }}
      />
      <section className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeader title="Modern AI-Era Threats" description="Open each threat profile to learn what it is, why it is dangerous, and what to do before you respond." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {aiThreats.map((threat) => <CyberCard key={threat.slug} title={threat.title} summary={threat.summary} href={threat.href} icon={threat.icon} />)}
          </div>
        </div>
      </section>
    </>
  );
}
