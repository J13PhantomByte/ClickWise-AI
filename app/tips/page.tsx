import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CyberCard from "@/components/CyberCard";
import { tips } from "@/lib/data";

export const metadata = {
  title: "Safe Digital Habits"
};

export default function TipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Defense protocol"
        title="Safe Digital Habits"
        description="Cybersecurity becomes easier when the right habits are automatic. Open each tip for steps, common mistakes, and quick checklists."
        cta={{ label: "Take Cyber Check", href: "/quiz" }}
      />
      <section className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeader title="Your Defense Protocol" description="Practical actions for shared devices, passwords, links, OTPs, privacy, and permissions." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {tips.map((tip) => <CyberCard key={tip.slug} title={tip.title} summary={tip.summary} href={tip.href} icon={tip.icon} />)}
          </div>
        </div>
      </section>
    </>
  );
}
