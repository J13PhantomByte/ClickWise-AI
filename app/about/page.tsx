import Link from "next/link";
import { Eye, Rocket, ShieldCheck, UsersRound } from "lucide-react";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  const blocks = [
    {
      title: "What is ClickWise AI",
      text: "ClickWise AI is a cybersecurity awareness campaign that helps people make safer decisions before clicking, logging in, forwarding, or trusting digital content.",
      icon: ShieldCheck
    },
    {
      title: "Mission",
      text: "Make cyber safety practical, visual, and memorable for students, campus communities, digital users, and technology campaigns.",
      icon: Rocket
    },
    {
      title: "Vision",
      text: "A digital culture where privacy, verification, and calm skepticism are normal habits, especially as AI makes deception easier to scale.",
      icon: Eye
    },
    {
      title: "Target Users",
      text: "Students, campus communities, everyday digital users, and teams running awareness programs in the AI era.",
      icon: UsersRound
    }
  ];

  return (
    <>
      <PageHero
        eyebrow="Campaign identity"
        title="Think Before You Click"
        description="ClickWise AI exists because the AI era changes the shape of trust. Messages look cleaner, voices sound familiar, and fake pages appear faster. Awareness has to become sharper too."
        cta={{ label: "Take Cyber Check", href: "/quiz" }}
      />
      <section className="px-4 py-16">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          {blocks.map((block) => (
            <div key={block.title} className="glass rounded-3xl p-6 md:p-8">
              <span className="mb-6 inline-flex rounded-2xl border border-cyan/30 bg-cyan/10 p-3 text-cyan">
                <block.icon className="h-6 w-6" />
              </span>
              <h2 className="text-2xl font-black text-white">{block.title}</h2>
              <p className="mt-4 text-base leading-8 text-slate-300">{block.text}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-4xl rounded-[2rem] border border-cyan/20 bg-cyan/10 p-8 text-center">
          <h2 className="font-[var(--font-orbitron)] text-3xl font-black uppercase text-white">Why it matters in the AI era</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            The same tools that help people learn and create can also write polished scams, clone voices, fabricate screenshots, and personalize pressure. ClickWise AI turns that new reality into clear everyday behavior.
          </p>
          <div className="mt-7">
            <Link href="/quiz" className="focus-ring rounded-full">
              <CTA label="Start Cyber Check" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
