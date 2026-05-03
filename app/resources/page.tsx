import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CyberCard from "@/components/CyberCard";
import { resources } from "@/lib/data";

export const metadata = {
  title: "Resources"
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Tactical resources"
        title="Awareness Materials"
        description="Download-ready campaign concepts for anti-phishing habits, computer lab safety, and AI scam awareness."
        cta={{ label: "Contact Campaign Team", href: "/contact" }}
      />
      <section className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeader title="Resource Library" description="Each resource opens a preview page with purpose, key points, and related material." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {resources.map((resource) => <CyberCard key={resource.slug} title={resource.title} summary={resource.summary} href={resource.href} icon={resource.icon} />)}
          </div>
        </div>
      </section>
    </>
  );
}
